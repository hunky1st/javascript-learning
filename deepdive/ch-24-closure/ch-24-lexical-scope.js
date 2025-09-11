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
bar(); // 호출이 어디서 돼거나 상관없이 항상 x = 100

//렉시컬 스코프는 이처럼 함수가 호출된곳이 아닌, 태어난 곳 기준으로 스코프가 잡힌다는개념.
