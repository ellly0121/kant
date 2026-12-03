function getWeatgerData() {
    const b = "오늘 날씨";
    if (true) {
        const c = "if 문 내에서 선언된 변수";
        console.log(b);
        console.log(c);
    }
}
getWeatgerData();
// 호이스팅 (Hoisting)
// var: 호이스팅 underfined
console.log(a); // undifined
var a = "전역변수";
console.log(a); 

// 2. let / const : 호이스팅되고 초기화 안됨
let bb = 20;
console.log(bb); // ReferenceError

// 3. function: 함수 전체가 호이스팅 된다. 정상 실행   
getData();
function getData() {console.log("Data...");}

// 4. Arrow Function : Hosting 불가
const login = () => { console.log("로그인 성공"); };
login();
