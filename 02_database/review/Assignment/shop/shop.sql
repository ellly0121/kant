-- # SQL 실습 과제 02 - **상품 데이터베이스 시드 데이터 적재**
-- **유의사항:** 데이터 및 테이블 간 무결성 원칙을 준수하세요.

-- 다음 테이블을 대상으로 DDL과 DML을 작성하세요.

-- 1. 상품용 데이터베이스 생성
CREATE DATABASE shops ; 

--  3. 카테고리 테이블 설계 (카테고리: ID, 이름, 설명)
CREATE TABLE categories
(
    category_id       SERIAL          PRIMARY KEY,
    category_type     VARCHAR(10)     NOT NULL,
    description      TEXT            
);
-- - 회원 테이블 (membe_id, name, gender, phone, email, join_date)
CREATE TABLE members
(
    member_id   SERIAL        PRIMARY KEY,
    name        VARCHAR(30)   NOT NULL,
    gender      CHAR(1)       NOT NULL,
    phone       VARCHAR(20),
    email       VARCHAR(50),
    join_date    DATE         NOT NULL
);

--  2. 상품 테이블 설계 (상품:ID, 이름, 가격, 재고량, 카테고리, 설명)
CREATE TABLE products
(
    product_id      SERIAL          PRIMARY KEY,
    name            VARCHAR(10)     NOT NULL,
    price           NUMERIC(12,2)   NOT NULL DEFAULT 0 CHECK(price >= 0),             
    stock_qty       INT             NOT NULL DEFAULT 0 CHECK(stock_qty >= 0),            
    categories      INT             NOT NULL REFERENCES categories (category_id),
    description    TEXT           
);


-- 4. 상품 장바구니 테이블 설계 (장바구니: ID, 사용자ID, 상품ID, 수량)
CREATE TABLE carts
(
    cart_id        SERIAL          PRIMARY KEY,
    member_id      INT             NOT NULL,
    product_id     INT             NOT NULL REFERENCES products (product_id),
    qty            INT             NOT NULL DEFAULT 1 CHECK(qty >=1),

    --외래키
    CONSTRAINT fk_members
        FOREIGN KEY (member_id)
        REFERENCES members (member_id)
);
