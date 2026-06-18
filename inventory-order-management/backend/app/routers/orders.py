from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app import schemas
from app.crud import orders as crud_orders
from app.database import get_db

router = APIRouter(prefix="/orders", tags=["Orders"])


def _serialize_order(order):
    """Attach derived display fields (customer_name, product_name) for response."""
    data = schemas.OrderOut.model_validate(order, from_attributes=True)
    data.customer_name = order.customer.full_name if order.customer else None
    for item_out, item in zip(data.items, order.items):
        item_out.product_name = item.product.name if item.product else None
    return data


@router.post("", response_model=schemas.OrderOut, status_code=status.HTTP_201_CREATED)
def create_order(order_in: schemas.OrderCreate, db: Session = Depends(get_db)):
    order = crud_orders.create_order(db, order_in)
    return _serialize_order(order)


@router.get("", response_model=schemas.PaginatedOrders)
def list_orders(
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    total, items = crud_orders.list_orders(db, page=page, page_size=page_size)
    return {
        "total": total,
        "page": page,
        "page_size": page_size,
        "items": [_serialize_order(o) for o in items],
    }


@router.get("/{order_id}", response_model=schemas.OrderOut)
def get_order(order_id: int, db: Session = Depends(get_db)):
    order = crud_orders.get_order(db, order_id)
    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Order with id {order_id} not found",
        )
    return _serialize_order(order)


@router.delete("/{order_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_order(order_id: int, db: Session = Depends(get_db)):
    order = crud_orders.get_order(db, order_id)
    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Order with id {order_id} not found",
        )
    crud_orders.delete_order(db, order)
    return None
