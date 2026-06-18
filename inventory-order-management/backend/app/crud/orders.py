from typing import Optional

from fastapi import HTTPException, status
from sqlalchemy.orm import Session, joinedload

from app import models, schemas


def get_order(db: Session, order_id: int) -> Optional[models.Order]:
    return (
        db.query(models.Order)
        .options(joinedload(models.Order.items).joinedload(models.OrderItem.product))
        .filter(models.Order.id == order_id)
        .first()
    )


def list_orders(db: Session, page: int = 1, page_size: int = 10):
    query = db.query(models.Order).options(
        joinedload(models.Order.items).joinedload(models.OrderItem.product)
    )
    total = query.count()
    items = (
        query.order_by(models.Order.id.desc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )
    return total, items


def create_order(db: Session, order_in: schemas.OrderCreate) -> models.Order:
    """
    Creates an order, validates stock for every item BEFORE making any
    changes, then atomically reduces stock and persists the order.
    The whole operation runs in a single DB transaction.
    """
    customer = (
        db.query(models.Customer)
        .filter(models.Customer.id == order_in.customer_id)
        .first()
    )
    if not customer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Customer with id {order_in.customer_id} not found",
        )

    if not order_in.items:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Order must contain at least one item",
        )

    # Aggregate quantities in case the same product appears twice in payload
    aggregated_quantities: dict[int, int] = {}
    for item in order_in.items:
        aggregated_quantities[item.product_id] = (
            aggregated_quantities.get(item.product_id, 0) + item.quantity
        )

    products_by_id: dict[int, models.Product] = {}
    for product_id, qty in aggregated_quantities.items():
        product = (
            db.query(models.Product)
            .filter(models.Product.id == product_id)
            .with_for_update()
            .first()
        )
        if not product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Product with id {product_id} not found",
            )
        if product.stock < qty:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=(
                    f"Insufficient stock for product '{product.name}' "
                    f"(SKU: {product.sku}). Available: {product.stock}, requested: {qty}"
                ),
            )
        products_by_id[product_id] = product

    # All validations passed -> build the order
    order = models.Order(customer_id=customer.id, total_amount=0)
    db.add(order)
    db.flush()  # get order.id without committing

    total_amount = 0
    for product_id, qty in aggregated_quantities.items():
        product = products_by_id[product_id]
        unit_price = product.price
        subtotal = unit_price * qty

        order_item = models.OrderItem(
            order_id=order.id,
            product_id=product.id,
            quantity=qty,
            unit_price=unit_price,
            subtotal=subtotal,
        )
        db.add(order_item)

        # Reduce stock atomically
        product.stock -= qty

        total_amount += subtotal

    order.total_amount = total_amount

    db.commit()
    db.refresh(order)
    return get_order(db, order.id)


def delete_order(db: Session, order: models.Order) -> None:
    # Restock items before deleting (cancellation restores inventory)
    for item in order.items:
        product = db.query(models.Product).filter(models.Product.id == item.product_id).first()
        if product:
            product.stock += item.quantity
    db.delete(order)
    db.commit()
