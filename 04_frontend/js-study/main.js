// console.log("Hello World");
// console.log(1 + 20);
// console.log([1, 2, 3]);
// console.table([
//     { 과목: 'HTML', 점수: 90 },
//     { 과목: 'Python', 점수: 80 },
//     { 과목: 'DB', 점수: 96 },
// ]);

// var age = 30; // 현재는 사용하지 않는 문법
const name = "김칸트"; // 상수 
let score = 80; // 변수 
score = score + 15;

console.log(score);

// 자료형
let age = 30;

console.log(typeof 20);
console.log(typeof "Hello");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof age);
console.log(typeof null); // null은 원시값, 초기 버그
console.log(typeof 10n); // bigint
console.log(typeof [1, 2, 3]); // object
console.log(typeof { a: 1 }); // object

console.clear();
let course = "수영기초";
const week = 3;
console.log("강좌: " + course);
console.log(`강좌: ${course}, ${week}주 `);
course = "Tennis Basic";
console.log(
    course.length,
    course.toUpperCase(),
    course.toLowerCase(),
    course.includes("Basic"),
);

console.log("3" + 4);
console.log(Number("3") * 4); // NaN (Not a Number)
console.clear();

// 연산자
console.log(1 == "1"); // "1" 숫자로 형을 변환한 후에 비교연산 : true
console.log(1 === "1"); // 자료형까지 비교 (이 연산자만 사용한다.): false

// false => 0 
console.log(0 == false); // true

// 나머지 연산(Moduler) %
console.log(10 % 3); // 1

// 거듭제곱
console.log(2 ** 10); // 20^10 = 1024

// zero division
console.log(10 / 0); // Infinity

console.clear();

// 조건문
const score2 = 87;

let grade;

if (score2 >= 90) {
    grade = "A";
} else if (score2 >= 80) {
    grade = "B";
} else {
    grade = "C";
}
console.log(`${score2}점은 ${grade}등급`); // ()점은 ()등급

// switch
console.clear()
const day = "화요일";

switch (day) {
    case "토요일":
    case "일요일":
        console.log("주말 입니다.");
        break;
    default:
        console.log("평일 입니다.");
}

// 삼항 연산자
console.clear();

const age2 = 18;

const label = age2 > 20 ? "성인" : "미성년";
console.log(label);

// 논리 연산자
const isMember = true,
    hasCoupon = false;

console.log(isMember && hasCoupon); // AND false
console.log(isMember || hasCoupon); // OR false
console.log(!isMember); // NOT false

// 반복문
/**
for (초기시작값; 종료조건; 증감) {
    반복 로직
 }
*/

let a = 1;
// a++; // a = a + 1;
// ++a; // a = a + 1;
console.log(a++); // 1
console.log(a); // 2

let b = 1; 
console.log(++b); // 2 
console.log(b); // 1

// a--; // a = a - 1;
// --a; // a = a - 1;

// i : 0, 1, 2, 3, 4
// 5회 반복
for (let i = 0; i < 5; i++) {
    console.log(`${i} 번째 반복`);
}

// while (조건) <= 조건이 true 인 동안 계속 반복
let amount = 1000;
let months = 0;

while (amount < 10000) // 무한루프를 돌지 않게 탈출 루프 적어줘야함
{
    amount = amount * 1.1;
    // months++;

    if (months === 12) break;
}

console.log(`${months}개월 뒤에 ${Math.round(amount)}원이 됩니다.`);

console.clear();

// 배열에서 값을 하나씩

const fruits = ["사과", "바나나", "귤"];
for (const fruit of fruits) {
    console.log(fruit);
}

const score3 = [72, 95, 64, 91];
let sum = 0;
let max = score3[0]; // 72

for (const s of score3) {
    sum += s; //sum = sum +s;  
    if (s > max) max = s; 
}

// 평균 (), 최고()
console.log(`평균 ${sum / score3.length}, 최고 ${max}`);

console.clear();
// break, continue
for (let i = 0; i < 10; i++){
    if (i % 2 === 0) continue; // 짝수는 건너뛴다. -> 홀수에만
    if (i> 7) break;
    
    console.log(i);
}

// 구구단 for 2번 반복 1단 ~ 9단

for (let i = 1; i < 9; i++){
    console.log(`${i}단`);
    
    for (let i = 1; i < 9; i++){
        console.log(`${i} x ${i} =  ${i * 1}`);
    }
}

console.clear();

