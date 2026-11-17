

-- ### 1. 시드 데이터 작성

-- - 1회차에서 만든 상품 관련 테이블에 기초 데이터를 적재하는 SQL 파일을 작성하세요.
-- - `sportscenter_seed.sql` 파일을 참고하세요.
--==========================================
-- DATA DUMP 
--==========================================
-- categories // products // carts // members 



--  카테고리 테이블 설계 (카테고리: ID, 이름, 설명)
INSERT INTO categories (category_id, category_type,description) 
VALUES
    (1, '과일', '달다달아'),
    (2, '야채', '맛있다'),
    (3, '육류', '부드럽다'),
    (4, '어류', '신선하다');
 

--  상품 테이블 설계 (상품:ID, 이름, 가격, 재고량, 카테고리, 설명)
INSERT INTO products (product_id, categories, name, price, stock_qty, description) 
VALUES
    (18, 1, '사과', 15000, 40, '청송에서 올라온 꿀 과일'),
    (28, 2, '토마토', 5000, 50,'당진에서 올라온  제철 야채'),
    (30, 3, '꽃등심', 30000, 20,'횡성에서 잡아온 싱싱한 한우'),
    (47, 4, '꼬막', 10000, 30, '통영에서 새벽에 올라온 조개');


-- - 회원 테이블 (membe_id, name, gender, phone, email, join_date)
INSERT INTO members (member_id, name, gender, phone, email, join_date)
VALUES 
(1000, '장원영', 'F', '010-1111-2222', NULL, '2026-01-21'),
(1001, '안유진', 'F', '010-2222-3333', 'iveyujin@gmail.com', '2026-01-22'), 
(1002, '김선호', 'M', '010-4444-5555', 'imsunho@naver.com', '2026-04-18'),
(1003, '변우석', 'M', '010-6666-7777', NULL, '2026-08-15'),
(1004, '정해인', 'M', NULL, 'imsunin@gmail.com', '2026-10-10');


-- 상품 장바구니 테이블 설계 (장바구니: ID, 사용자ID, 상품ID, 수량)
INSERT INTO carts (cart_id, member_id, product_id, qty) 
VALUES
    (101, 1004, 28, 2),
    (102, 1001, 47, 10),
    (103, 1000, 30, 5),
    (104, 1003, 18, 4),
    (105, 1002, 28, 10);
    
    
    