from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app import models, schemas
from app.crud import products as crud_products
from app.database import get_db

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/summary", response_model=schemas.DashboardSummary)
def get_summary(
    low_stock_threshold: int = Query(10, ge=0),
    db: Session = Depends(get_db),
):
    total_products = db.query(models.Product).count()
    total_customers = db.query(models.Customer).count()
    total_orders = db.query(models.Order).count()
    low_stock_products = crud_products.count_low_stock(db, threshold=low_stock_threshold)

    return {
        "total_products": total_products,
        "total_customers": total_customers,
        "total_orders": total_orders,
        "low_stock_threshold": low_stock_threshold,
        "low_stock_products": low_stock_products,
    }
