//챕터 24 클로져 초반부의 렉시컬 스코프 복기

const x = 100;
function foo() {
  const x = 1000;
  //bar함수가 호출된 곳
  bar();
}
//bar함수가 태어난 곳
function bar() {
  console.log(x);
}

foo();
bar(); // 호출이 어디서 되거나 상관없이 항상 x = 100

//렉시컬 스코프는 이처럼 함수가 호출된곳이 아닌, 태어난 곳 기준으로 스코프가 잡힌다는개념.

let scope2 = "global scope";
function checkscope2() {
  let scope2 = "local scope";
  // 이 시점에서 자신이 만들어진 local scope를 기억하는 클로저가 됨.
  function f() {
    return scope2;
  }
  // 함수의 결과값 - "local scope"를 반환함
  return f();
}
checkscope2();
// 그렇기 때문에 checkscope2()도 "local scope"문자열을 반환하고 끝남.
// 그러나 이는 중첩함수의 원리일뿐, 클료져의 핵심동작 원리가 아님.

let scope = "global scope";
function checkscope() {
  let scope = "local scope";
  // 이 시점에서 자신이 만들어진 local scope를 기억하는 클로저가 됨.
  function f() {
    return scope;
  }
  return f;
  // 함수 자체를 반환 - 함수 f를 반환함.
}
let s = checkscope()();
// 따라서 반환된 함수 f를 바로 실행하는 이 코드도 "local scope"를 반환하고 끝남
// 함수 자체가 자신이 태어난 스코프를 기억하고, 그 스코프가 사라진 다음에도 해당 스코프의 변수에 접근할 수 있는 함수 라는 정의를 따름
