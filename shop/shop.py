# 상품 목록 : 전체 상품을 번호.가격.재고 또는 품절로 출력
# 담기: 상품 번호와 수량을 받아 장바구에 추가, 이미 담긴 상품이면 수량을 더함
# 빼기: 상품 번호를 받아 장바구니에서 제거
# 장바구니:담긴 상품, 상품 합계,할인, 결제금액출력
# 쿠폰: 쿠폰 목록을 보여주고 하나를 골라 적용 한번에 1장
# 결제: 영수증 출력- 재고 감소- 장바구니 배우기 - 쿠폰 초기화
# q 종료

#쿠폰 없음	Discount	항상 0원
#10% 할인 (최대 5,000원)	RateDiscount(rate=0.1, max_amount=5000)
# 상품 합계 × 10%, 단 5,000원을 넘지 않음. 원 단위 미만은 버림
#3,000원 할인 (20,000원 이상 구매 시)	
# FixedDiscount(amount=3000, min_total=20000)	
# 상품 합계가 20,000원 이상이면 3,000원, 아니면 0원

#while True:

print("-"*65)
print("1.상품목록  2.담기  3.빼기  4.장바구니  5.쿠폰  6.결제  q.종료") 
print("-"*65)
print()
print("선택: 1\n")

#판매상품
class products:
    Number = 1
    def __init__(self, name, price, stock):

        self.number = products.Number
        products.Number += 1

        self.name = name
        self.price = price
        self.stock = stock


#상품목록1
prd1 = products("무선 이어폰", 89000, 3)
#재고파악
if prd1.stock > 0:
    print(f"{prd1.number}. {prd1.name:<10} {prd1.price:,}원 (재고 {prd1.stock}개) ")

else:
    print(f"{prd1.number}. {prd1.name:<10} {prd1.price:,}원 {prd1.stock}개 (품절)")

#상품목록2
prd2 = products ("텀블러", 15000, 10)
#재고파악
if prd2.stock > 0:
    print(f"{prd2.number}. {prd2.name:<12} {prd2.price:,}원 (재고 {prd2.stock}개) ")

else:
    print(f"{prd2.number}. {prd2.name:<12} {prd2.price:,}원 {prd2.stock}개 (품절)")

#상품목록3
prd3 = products ("보조배터리", 32000, 5)
#재고파악
if prd3.stock > 0:
    print(f"{prd3.number}. {prd3.name:<10} {prd3.price:,}원 (재고 {prd3.stock}개) ")

else:
    print(f"{prd3.number}. {prd3.name:<10} {prd3.price:,}원 {prd3.stock}개 (품절)")

#상품목록4
prd4 = products ("마우스패드", 9000, 0)
#재고파악
if prd4.stock > 0:
    print(f"{prd4.number}. {prd4.name:<11} {prd4.price:,}원 (재고 {prd4.stock}개) ")

else:
    print(f"{prd4.number}. {prd4.name:<11} {prd4.price:^,}원 (품절)")

#상품목록5
prd5 = products ("USB 허브", 18000, 4)
#재고파악
if prd5.stock > 0:
    print(f"{prd5.number}. {prd5.name:<13} {prd5.price:,}원 (재고 {prd5.stock}개) ")

else:
    print(f"{prd5.number}. {prd5.name:<13} {prd5.price:,}원 {prd5.stock}개 (품절)")

#상품리스트
product_list = [prd1,prd2,prd3,prd4,prd5]



    #주문데이터
orders = {}

while True:
    # print("1.상품목록  2.담기  3.빼기  4.장바구니  5.쿠폰  6.결제  q.종료")
    pick = int(input("상품 번호: "))
    
#품절확인
    for item in product_list:
        if pick == item.number:
            if item.stock == 0:
                print ("품절된 상품입니다.")
                break

#수량입력          
            amount = int(input("수량:"))

            if  amount <= 0:    
                print ("수량은 1개 이상 입력하세요.") 
                break 
#재고확인           
            if orders.get(item.name, 0) + amount > item.stock:
                print(f"재고가 부족합니다. (담을 수 있는 수량: {(item.stock) - orders.get(item.name,0)})")
                break

            if item.name in orders:
                orders[item.name] += amount
            else:
                orders[item.name] = amount
                print(f"{item.name} {amount}개를 담았습니다.")
                break


    #리스트 금액
    total_price = 0

    #for name, price, stock in orders:

        #total_price += price
        #total_price += stock
        #subtotal = price * amount
        #total_amount += subtotal
        #print(f"{name:>10} x {amount} {subtotal:,}원\n")

    #총 금액
    #print("-"*65)
    # print = sum(price × amount) #상품합계 = sum(가격 × 수량)
    # print = #할인 = 적용한 쿠폰.discount_amount(상품 합계)
    # print = #배송 (① - ②) 가 30,000원 이상이면 0원, 미만이면 3,000원  (장바구니가 비면 0원)
    # print(f"{'결제금액':<10}{total_price:>10,}원") # 결제금액 = ① - ② + ③

    # 영수증
    # print("-"*65)
    # print("영수증 출력")
    # print("결제가 완료되었습니다. 감사합니다!")


# 쿠폰:x  클래스: 디스카운트 #할인금액계산 항상0원
# 쿠폰:10%할인 (최대5천원) 클래스 RateDiscount(rate=0.1, max_amount=5000) 계산상품 합계 × 10%, 단 5,000원을 넘지 않음. 원 단위 미만은 버림
# 쿠폰:3,000원 할인 (20,000원 이상 구매 시) 클래스:FixedDiscount(amount=3000, min_total=20000) 할인금액계산상품 합계가 20,000원 이상이면 3,000원, 아니면 0원

