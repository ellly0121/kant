-- 데이터 베이스 생성(Data Definition Language) 
CREATE DATABASE sportscenter;

-- 회원 테이블 tbs_테이블명, viw_뷰명 (DDL)

CREATE TABLE members
(
    member_id       SERIAL         PRIMARY KEY, 
    name            VARCHAR(30)     NOT NULL,
    gender          CHAR(1)         NOT NULL,
    birth_year      SMALLINT        NOT NULL,
    phone           VARCHAR(20),
    email           VARCHAR(50),
    region          VARCHAR(10),
    join_date|      DATE           NOT NULL
);

-- 회원 등록 
--INSERT INTO members (컬럼1, 컬럼2, 컬럼3) VALUES (컬럼1값, 컬럼2값, 컬럼3값);
--INSERT INTO members VALUES (모든컬럼, , , ,);
--INSERT INTO members SELECT * FROM WHERE ~~~

-- INSER INTO members (컬럼1, 컬럼2, 컬럼3)
-- VALUES
-- (컬럼1값, 컬럼2값, 컬럼3값),
-- (컬럼1값, 컬럼2값, 컬럼3값),
-- (컬럼1값, 컬럼2값, 컬럼3값),
-- (컬럼1값, 컬럼2값, 컬럼3값)

-- DML : Data Multiple Langueage  
INSERT INTO members 
(
    name, 
    gender, 
    birth_year, 
    phone, 
    email, 
    region,
    join_date
)
VALUES 
(
    '김하늘', 
    'F', 
    1995, 
    '010-1234-5678', 
    'haneul@example.com', 
    '마포구',
    '2026-09-01'
);

INSERT INTO members 
(
    name,
    gender,
    birth_year,
    phone, 
    email, 
    region, 
    join_date
)
VALUES 
(
    '이준호', 
    'M', 
    1988, 
    '010-2345-6789',
     NULL, 
     '서대문구',
      '2026-09-03'
);

-- 종목 개설강좌 테이블 
CREATE TABLE sports 
(
    sports_id   SERIAL       PRIMARY KEY,
    sport_name  VARCHAR(20)  NOT NULL
);

INSERT INTO sports (sport_name) VALUES ('수영');
INSERT INTO sports (sport_name) VALUES ('헬스');

-- 종목 개설강좌 목록
CREATE TABLE courses
(
    course_id       SERIAL          PRIMARY KEY,
    sport_id       INT             NOT NULL REFERENCES sports (sport_id), -- 외래키 (Foregn Key)
    course_name     VARCHAR(30)     NOT NULL,
    level           VARCHAR(10)     NOT NULL,
    class_days      VARCHAR(10)     NOT NULL,
    start_time      TIME            NOT NULL,
    capacity       SMALLINT         NOT NULL,
    fee             INT             NOT NULL
);

INSERT INTO courses 
(
    sport_id,
    course_name,
    level,
    class_days,
    start_time, 
    capacity, 
    fee
    )
VALUES 
(
    1,
    '수영 초급 새벽반', 
    '초급', 
    '월수금', 
    '06:00', 
    20, 70000
    );
INSERT INTO courses 
(
    sport_id, 
    course_name, 
    level, 
    class_days, 
    start_time, 
    capacity, 
    fee
    )
VALUES 
(
    2, 
    '헬스 자유이용', 
    '자유', 
    '매일', 
    '06:00', `
    50, 50000
);

INSERT INTO courses (sport_id, course_name, level, class_days, start_time, capacity, fee)
VALUES (1, '수영 초급 새벽반', '초급', '월수금', '06:00', 20, 70000);
INSERT INTO courses (sport_id, course_name, level, class_days, start_time, capacity, fee)
VALUES (2, '헬스 자유이용', '자유', '매일', '06:00', 50, 50000);

INSERT INTO courses (sport_id, course_name, level, class_days, start_time, capacity, fee)
VALUES (30, '헬스 자유이용', '자유', '매일', '06:00', 50, 50000);

-- 1:1 사물함 테이블
CREATE TABLE lockers
(
    locker_no       INT         PRIMARY KEY,
    member_id       INT         NOT NULL UNIQUE REFERENCES members (member_id) ON DELETE CASCADE,
    asign_date      DATE        NOT NULL
);

INSERT INTO lockers VALUES (101, 1, '2026-11-01');
INSERT INTO lockers VALUES (102, 1, '2026-11-01');

INSERT INTO members (name, gender, birth_year, join_date)
VALUES ('임시회원', 'M', 2000, '2026-11-01');
SELECT member_id, name FROM members;

INSERT INTO lockers VALUES (102, 3, '2026-11-01'); -- 임시회원


----수강 신청 테이블
CREATE TABLE enrollments
(
    member_id         INT             NOT NULL REFERENCES members (member_id),
    course_id         INT             NOT NULL REFERENCES courses (course_id),
    enroll_month      CHAR(7)         NOT NULL,
    status            VARCHAR(10)     NOT NULL,
    pay_amount        NUMERIC(8,2)    NOT NULL CHECK (pay_amount >= 0),
    PRIMARY KEY (member_id, course_id, enroll_month)
);

 INSERT INTO enrollments 
 VALUES (1, 1, '2026-11', '수료', 50000);
 VALUES (2, 2, '2026-10', '수료', 70000);
 VALUES (2, 2, '2026-10', '수료', 0000);

 --명세표 강사 테이블 만들기
DROP TABLE IF EXISTS instructor cascade;

CREATE TABLE instructors
(
    instructor_id       SERIAL         PRIMARY KEY,
    name                VARCHAR(30)    NOT NULL,
    sport_id            INT            NOT NULL REFERENCES sports (sport_id),
    phone               VARCHAR(20),            
    hire_date           DATE           NOT NULL
);

INSERT INTO instructors (name, sport_id, phone, hire_date)
VALUES
('홍길동', '1', '0101234-1234', '2025-01-01'),
('김태희', '2', '0101234-0000', '2025-01-10');

-- 테이블 수정 ALTER TABLE 

ALTER TABLE courses
ADD COLUMN instructor_id INT REFERENCES instructor (instructor_id);

SELECT 
course_name AS 강좌명,
fee AS 수강료,
fee * 3 AS "3개월 수강료"
FROM courses
LIMIT 5;

-- 지역이 써있는 사람들 적어라
SELECT DISTINCT region FROM members;
-- 아디와 등급 수강 중에 
SELECT DISTINCT sport_id, level FROM courses;

--회원번호가 7이하인 회원의 모든사람들
SELECT * FROM members WHERE member_id <= 7;
-- 마포구에만 사는 사람들
SELECT * FROM members WHERE region = '마포구';
-- 이메일이 없는사람 
SELECT * FROM members WHERE email IS NULL; 
-- 이메일 없는 사람중에 몇명인지
SELECT COUNT(*) AS "E-MAIL 미기재" FROM members WHERE email IS NULL; 
-- 생일이 1995-2000 사이에 있는 회원들
SELECT * FROM members WHERE birth_year BETWEEN 1995 AND 2000;
-- 코스번호가 1,5,10 수강이 뭔지
SELECT * FROM courses WHERE course_id IN (1 , 5, 10);
-- 회원중에 김씨인사람만
SELECT * FROM members WHERE name LIKE '김%';
