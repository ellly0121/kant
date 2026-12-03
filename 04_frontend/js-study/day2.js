// 호이스팅 (Hoisting)
// var: 호이스팅 underfined
console.log(a); // undifined
var a = "전역변수";

// 2. let / const : 호이스팅되고 초기화 안됨
let bb = 20;
console.log(bb); // ReferenceError

// 3. function: 함수 전체가 호이스팅 된다. 정상 실행   
getData();
function getData() {console.log("Data...");}

// 4. Arrow Function : Hosting 불가
const login = () => { console.log("로그인 성공"); };
login();

// 함수 Function
// const a = "전역변수"
/**   기본적인함수명
 // function 함수명 (파라메터명, ...)
 {
    
 return 반환값; 
 }
 */
function getWeatgerData() {
    const b = "오늘 날씨";
    if (true) {
        const c = "if 문 내에서 선언된 변수";
        console.log(b);
        console.log(c);
    }
}
getWeatgerData();


console.clear();
// 함수 파라메터 
function add(a,b) {
    let sum = a + b;
    return sum; // return a + b; 
}

let result = add(10, 20);
console.log(result)

console.log(add(5, 2));
//=====================================================
// 함수 표현식 
const sub = function (a, b) {
    return a - b;
};

console.log("뺄셈 연산: 함수표현식", sub(10, 5));

//화살표함수(Arrow Function)
console.clear();

const mul =(a,b) => a * b;
console.log("화살표 함수:", mul(5, 5))

// 기본값
console.clear();
function loginwithId(userId= "방문자") {
    console.log(userId, "로그인 성공했습니다.");
};

loginwithId("zack");
loginwithId();

function divide(a,b) {
    if (b === 0) return null;
    return a/b;
}

// 널 병합 연산자 ??
// () ?? () 왼쪽이 null 이면 오른쪽을 반환
console.log(divide(10, 0) ?? "0으로 나눌 수 없습니다."); // ?? 앞에 있는 값이 NULL 뒤에 있는걸 실행 . 아니면 자기 자신 출력

// =====================================
// 콜백 함수 (callback Function)
// 함수를 파라메터로 전달
console.clear();

function repeat(time, action) {
    for (let i = 0; i < time; i++) {
        action(i);
    }
}
//repeat (5, 함수)
repeat(5, (n) => console.log(`${n}번째 실행`));

function actionFunc(n) {
    console.log(`${n}번째 실행`)
}

// repeat(10, actionFunc);
// actionFunc(10);

// ====================================================
//  배열
const fruits = ["사과", "바나나"];
console.log(fruits);

fruits.push("포도"); // Array 에 마지막에 추가
console.log(fruits);
fruits.unshift("딸기"); // Array 맨 앞에 추가
console.log(fruits);
console.log(fruits.length, fruits[2], fruits.at(-1))
// indexOf("검색할값") 없는 경우 -1 이 리턴
console.log(fruits.indexOf("사과")); 
console.log(fruits.indexOf("망고"));
console.log(fruits.includes("망고"));


// slice(from, to) : 특정 영역을 짤라서 새로운 배열(from, to-1)로 반환
const copyArray = fruits.slice(1, 3);
console.log(copyArray)

//======================================================================
// 객체 
console.clear();

const user = {
    name: "황현정",
    age: 30,
    skills: ["HTML", "Javascript", "DB"]
};

// 값 -> JSON 문자열 변경 
const jsonStr = JSON.stringify(user);
console.log(typeof jsonStr, jsonStr);
return;

// JSON 문자열을 -> 값 object

console.log(user.name, user.age, user.skills[0]);

// 없는 키 추가
user.email = "hhh960121@aaa.com";    //추가
user.age = 28;                       //수정
delete user.email;                   //삭제

user.skills.push("TS");              //객채의 배열속성에 추가

console.log(user.skills);

const product = [
    {name: "키보드", price: 3000, stock:3},
    {name: "마우스", price: 5000, stock:0},
    {name: "모니터", price: 12000, stock:10},
];

let total = 0;
const soldOut = [];

for (const p of product) {
    total += p.price * p.stock;
    if (p.stock === 0) soldOut.push(p.name);
}

console.log(`재고 금액 합계: ${total.toLocaleString()}원`);
console.log(`품절 상품 : ${soldOut}`);


