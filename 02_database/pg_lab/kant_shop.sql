-- 데이터베이스 생성
DROP DATABASE IF EXISTS kant_shop;
CREATE DATABASE kant_shop;

-- 2. 새로 만든 데이터베이스에 접속 (특정 DB를 사용하겠다.)
\c kant_shop

--3. 상품 테이블 생성
CREATE TABLE product (  --produc라는 테이블 만들기
    id SERIAL PRIMARY KEY, 
--상품번호를 저장할 열 이름(id) + 값을 생략하면 번호가 자동으로 들어감 1,2,3(serial) 상품을 구별하는 이름(primary key)
     name VARCHAR(100) NOT NULL, 
     --상품이름을 저장할 열(name) + 최대 100자 까지 저장(varchar) + 반드시 값이 있어야하고 빈문자열''허용
     price int NOT NULL,
     stock int NOT NULL
);

-- 4. 상품 초기 데이터 입력
INSERT INTO product (name, price, stock) VALUES --
('무선 이어폰', 35000, 100),
('게이밍 마우스', 28000, 85),
('27인치 모니터', 259000, 15 ),
('USB-C 허브', 19900, 200),
('노트북 거치대', 24000, 7);