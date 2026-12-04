// 예외처리
// try catch finally

function parseUser(text) {
    try {
        return JSON.parse(text); // 텍스트를 JSON 객체를 반환
    } catch (error) {
        console.log("읽기 실패", error.name);
        return null;
    } finally {
        console.log("JOSN 파싱 작업 종료");
    }
}

console.log(parseUser('{"name": "김칸트"}'));
console.log(parseUser('{name: "홍길동"}'));

// Error Rasie : 에러 생성
console.clear()
// 출금(잔액, 출금 요청 금액)
function withdraw(balance, amount) {
    // 잔액보다 출금 요청 금액이 큰 경우 
    if (amount > balance)
        throw new Error(`잔액이 부족합니다.(${balance}원)`);
}

try {
    withdraw(10000, 20000);
} catch (error) {
    console.log("실패:", error.message);
}
console.clear();
// 스프레드 
const nums = [1, 2, 3];

const total = [...nums, 4, 5]; // [1,2,3,4,5]

console.log(total);

console.clear();
// 객체 스프레드
const settings = { theme: "dark", Fontsize: 16 };

const globalSettings = { ...settings, fontFamily: "namum gothic" };

console.log(globalSettings)

console.clear();
// ? / ??
// ?. : 없으면 에러 대신 undefined / ?? : null·undefined일 때만 기본값
const user = { name: "김칸트", age: 23, level: 10 };

console.log(user.profile?.image); // 에러 대신에 undifined
// console.log(user.getLevel());
console.log(user.getLevel?.()); // 없는 메서드도 안전하게 .. // ?.() : 메서드가 있으면 실행, 없으면 에러 없이 undefined

// ?? 널 병합연산자
// A ?? B; // A가 Null 이면 B, A가 Null 이 아니면 A

console.log(user.level ?? 50); //10
console.log(user.nickname ?? "익명사용자");