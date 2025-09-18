class Pet {
  // 1. constructor (생성자)
  // new 키워드로 객체를 만들 때 딱 한 번 실행되는 특별한 메서드.
  // 객체의 초기 상태(이름, 종)를 설정한다.
  constructor(name, species) {
    this.name = name;
    this.species = species;
    console.log(`${this.name}(${this.species})가 가족이 되었어요!`);
  }

  // 2. 프로토타입 메서드 (Prototype Method)
  // 만들어진 객체(인스턴스)가 사용하는 기능.
  // this를 통해 객체 자신의 속성에 접근할 수 있다.
  speak() {
    console.log(`${this.name}이(가) 소리를 냅니다.`);
  }

  // 3. 정적 메서드 (Static Method)
  // 객체를 만들지 않고, 클래스(설계도) 자체에 소속된 기능.
  // this를 사용할 수 없으며, 객체의 속성과 관계없는 공통 기능을 정의할 때 쓴다.
  static getFamily() {
    console.log("Pet 클래스는 강아지와 고양이의 가족입니다.");
  }
}

// --- 실행 및 확인 ---

// 1. 생성자(constructor) 호출
// new Pet(...)을 하는 순간 constructor가 실행된다.
const bboBbo = new Pet("뽀뽀", "강아지"); // 뽀뽀(강아지)가 가족이 되었어요!
const yeolMae = new Pet("열매", "고양이"); // 열매(고양이)가 가족이 되었어요!

// 2. 프로토타입 메서드 호출
// 각 객체(bboBbo, yeolMae)가 자신의 메서드를 호출한다.
bboBbo.speak(); // 뽀뽀이(가) 소리를 냅니다.
yeolMae.speak(); // 열매이(가) 소리를 냅니다.

// 3. 정적 메서드 호출
// 객체가 아닌 Pet 클래스(설계도) 이름으로 직접 호출한다.
Pet.getFamily(); // Pet 클래스는 강아지와 고양이의 가족입니다.

// bboBbo.getFamily(); // TypeError: bboBbo.getFamily is not a function
// 정적 메서드는 객체가 호출할 수 없어서 위 코드는 에러가 난다.
