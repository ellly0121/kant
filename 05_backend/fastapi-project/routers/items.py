# fastapi 패키지에서 FastAIP 클래스를 가져온다.
from fastapi import APIRouter, HTTPException
from models.item import Item, ItemColor, prod_items

router = APIRouter(prefix="/items", tags=["상품"])
# ===========================================================
# 경로 데코레이터
# http://127.0.0.1:8000/items/123 <123이라는 파라메타로> 
# 쿼리 매개변수 q: query
# http://127.0.0.1:8000/items/123?q=abc  
# ===========================================================
@router.get("/{item_id}", summary="개별 상품 조회")
def read_item(item_id : int) -> Item:
    if item_id not in prod_items: 
        raise HTTPException(status_code=404, detail="없는 아이템입니다.")

    return prod_items[item_id]

    # DB 에서 해당 item_id 쿼리 리턴되는 상품명을 반환
    return Item(id=item_id, name="기계식 키보드")

# 퀴즈 -1 
# 상품Id, 가격, 수량을 입력받아서 합계금액을 반환하는 라우터
# http://localgost:8000/items/order/1234?price=1000&qty=5
@router.get("/order/{item_id}")
def sum_price(item_id : int, price: int = 1000, qty:int = 1):
    return{"sum_price" : price * qty}

