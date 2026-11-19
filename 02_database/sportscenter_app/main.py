import psycopg
from psycopg.rows import dict_row #내가 패치하는 모든 로우를 딕셔너리로 볼 수 있음

# DSN: Data Soure Name 

DSN = "host=localhost port=5432 dbname=sportscenter user=postgres password=admin1234" 

MONTH = "2026-11"

LIST_SQL = """
SELECT DISTINCT c.course_id, s.sport_name, c.course_name, c.class_days, c.fee 
FROM courses c
JOIN sports s ON c.sport_id = s.sport_id
LEFT JOIN enrollments e ON c.course_id = e.course_id
                         AND e.enroll_month  = %s
ORDER BY c.course_id;
"""

#회원 이름으로 회원 ID 조회
# - 회원 이름을 입력받아 해당 회원의 ID를 조회합니다.
# - 조회한 회원 ID를 `MEMBER_ID`에 저장합니다.
# - 회원 ID 조회 기능은 별도의 함수로 작성합니다.

def member_id (conn, name):
    row = conn.execute("SELECT m.member_id FROM members m WHERE m.name = %s", (name,)).fetchone()

    if row is None:
        return None
    
    return row['member_id']


# 3. 강좌 검색 기능
# 강좌명을 입력받아 비슷한 강좌를 검색하는 기능을 구현하세요.
# 와일드카드를 활용하셔야 합니다.
def search_course (conn, course_name):
    surf = (f"%{course_name}%",)
    rows = conn.execute(
        """
        SELECT course_id, course_name
        FROM courses
        WHERE course_name LIKE %s
        ORDER BY course_id
        """,surf).fetchall()
    return rows


# 수강 신청가능 목록 조회
def list_courses(conn):
    for c in conn.execute(LIST_SQL, (MONTH,)):
        print(f"{c['course_id']:>3} | {c['sport_name']} | {c['course_name']} | {c['class_days']} | {c['fee']:,}원")

# 수강신청
def enroll(conn, member_id, course_id):
    #TODO: 신청한 강좌의 수강료 추출
    row = conn.execute("SELECT course_id, fee FROM courses WHERE course_id = %s", (course_id,)).fetchone()
    if row is None:
        print("해당강좌가 없습니다.")
        return row    row = conn.execute("SELECT course_id, fee FROM courses WHERE course_id = %s", (course_id,)).fetchone()
    if row is None:
        print("해당강좌가 없습니다.")
        return 
    fee = row['fee']

    conn.execute(
        "INSERT INTO enrollments (member_id, course_id, enroll_month, status, pay_amount) "
        "VALUES (%s,%s,%s,'수강중', %s)",
        (member_id, course_id, MONTH, fee)
    )
    print("수강신청 완료되었습니다.")


COURSE_ID = 1



def main():
    with psycopg.connect(DSN, row_factory=dict_row) as conn:
        #수강목록
        list_courses(conn)

        #강좌명 검색
        surf = input("강좌명: ").strip()
        rows = search_course(conn, surf)

        if not rows:
            print("해당 강좌가 없습니다.")
        else:
            for row in rows:
                print(row["course_id"], row["course_name"])

        #이름검색
        name = input("회원이름: ").strip()
        MEMBER_ID = member_id (conn, name)

        if MEMBER_ID is None:
            print("해당 회원을 찾을 수 없습니다.")
            return
                
        #수강신청
        enroll(conn, MEMBER_ID,COURSE_ID)

#



        # list_courses(conn)
        # #row =conn.execute("SELECT current_database(), current_user").fetchone()
        # #print ("연결 성공",row)
        # rows =conn.execute("SELECT course_id, course_name, fee FROM courses LIMIT 5 ").fetchall()
        # # print(row)
        # for row in rows:
        #     print(row["course_name"], row["fee"])

#--------------------------------------------------------------

if __name__ == "__main__":
    main()