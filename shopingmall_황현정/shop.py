#import random

# 쇼핑 타이틀
def shopping():
    print("-"*60)
    print("1.상품목록 2.담기 3.빼기 4.장바구니 5.쿠폰 6.결제 q.종료 ")
    print("-"*60)
# 쇼핑선택
    click = input ("선택: ").strip()
    return click

#목록생성
class product():
    def __init__(item,number, name, price, stock):
        item.number = number
        item.name = name
        item.price = price
        item.stock = stock

products_list = [
product(1, "무선이어폰", 89000, 3),
product(2, "텀블러", 15000, 10),
product(3, "보조베터리", 32000, 5),
product(4, "마우스패트", 9000, 0),
product(5, "USB 허브", 18000, 4)
]

orders = {}

#상품표시
def shop_product():
    for item in products_list:
        if item.stock > 0:
            print(f"{item.number}. {item.name:<10} {item.price:,}원 (재고 {item.stock}개) ")
        else:
            print(f"{item.number}. {item.name:<10} {item.price:,}원 {item.stock}개 (품절)")
#재고확인
def order():
    pick =input ("상품번호: ").strip()

    for item in products_list:
        if pick == str(item.number):
            if item.stock == 0:
                print("품절된 상품입니다.")
                return

            amount = int(input("수량: "))
    
            if amount <= 0:    
                print ("수량은 1개 이상 입력하세요.") 
                return
#재고부족           
            if amount > item.stock:
                print(f"재고가 부족합니다. (담을 수 있는 수량:{item.stock}개)")
                return
#담기
            if item.name in orders:
                orders[item.name] += amount
            else:
                orders[item.name] = amount
#재고소진
            item.stock -= amount
            print(f"{item.name} {amount}개를 담았습니다.")
            return
    
    print("상품 목록에 있는 번호를 입력하세요.")

# 4 장바구니
def shop_cart():
    if not orders:
        print("장바구니가 비어있습니다.")
        return
    
    print(f"{'상품명':<10} {'개수':>6} {'금액':>9}")
    print("-"*60)
# 장바구니 계산
    total = 0 
    for item in products_list:
        if item.name in orders:
            amount = orders[item.name]
            subtotal = item.price * amount
            total += subtotal
            print(f"{item.name:<15} x {amount:<5} {subtotal:>10,}원")

# 장바구니 영수증
    print("-"*60)
    print(f"{'상품합계':<10}{total:>21,}원")
    print(f"{'할인':<}")
    print(f"{'배송비'}")
    print(f"{'결제금액'}")
# 비어있음
def receipt():
    if not orders:
        print("장바구니가 비어있습니다.")
        return

    shop_cart()

    answer = input("결제하시겠습니까? ( Yes / No )").strip()
    if answer == "y":
        orders.clear()
        print("결제가 완료되었습니다. 감사합니다!")
        return True

    else:
        print("결제를 취소하겠습니다.")
        


    
 ###클릭클릭클릭           
while True:
    click = shopping()

    if click == "1":
        shop_product()

    elif click == "2":
        order()

    elif click == "4":
        shop_cart()

    elif click == "6":
        if receipt():
            break

    elif click == "q":
        print("종료")
        break



        










#  판매 상품

# 
#while True:
    #click_ 1