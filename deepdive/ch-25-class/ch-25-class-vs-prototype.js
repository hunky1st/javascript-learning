// === ES5 프로토타입 방식 ===

// 1. 부모 생성자 함수 (Animal)
function Animal(name) {
  this.name = name;
}
// 부모의 메서드는 prototype에 정의
Animal.prototype.speak = function () {
  console.log(`${this.name}이(가) 소리를 냅니다.`);
};

// 2. 자식 생성자 함수 (Dog)
function Dog(name) {
  Animal.call(this, name); // 부모 생성자 호출
}
Dog.prototype = Object.create(Animal.prototype); // Animal 상속
Dog.prototype.wagTail = function () {
  console.log(`${this.name}이(가) 꼬리를 흔듭니다.`);
};

// 2. 자식 생성자 함수 (Cat)
function Cat(name) {
  Animal.call(this, name); // 부모 생성자 호출
}
Cat.prototype = Object.create(Animal.prototype); // Animal 상속
Cat.prototype.purr = function () {
  console.log(`${this.name}이(가) 골골송을 부릅니다.`);
};

// === ES6 클래스 방식 ===

// 1. 부모 클래스 (Animal)
class AnimalClass {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(`${this.name}이(가) 소리를 냅니다.`);
  }
}

// 2. 자식 클래스 (Dog) - extends로 상속
class DogClass extends AnimalClass {
  constructor(name) {
    super(name); // 부모 생성자 호출
  }
  wagTail() {
    console.log(`${this.name}이(가) 꼬리를 흔듭니다.`);
  }
}

// 2. 자식 클래스 (Cat) - extends로 상속
class CatClass extends AnimalClass {
  constructor(name) {
    super(name); // 부모 생성자 호출
  }
  purr() {
    console.log(`${this.name}이(가) 골골송을 부릅니다.`);
  }
}

// --- 결과 확인 ---
console.log("--- 프로토타입 방식 ---");
const bboBboProto = new Dog("뽀뽀");
bboBboProto.speak(); // 뽀뽀이(가) 소리를 냅니다.
bboBboProto.wagTail(); // 뽀뽀이(가) 꼬리를 흔듭니다.

const yeolMaeProto = new Cat("열매");
yeolMaeProto.speak(); // 열매이(가) 소리를 냅니다.
yeolMaeProto.purr(); // 열매이(가) 골골송을 부릅니다.

console.log("\n--- 클래스 방식 ---");
const bboBboClass = new DogClass("뽀뽀");
bboBboClass.speak(); // 뽀뽀이(가) 소리를 냅니다.
bboBboClass.wagTail(); // 뽀뽀이(가) 꼬리를 흔듭니다.

const yeolMaeClass = new CatClass("열매");
yeolMaeClass.speak(); // 열매이(가) 소리를 냅니다.
yeolMaeClass.purr(); // 열매이(가) 골골송을 부릅니다.
