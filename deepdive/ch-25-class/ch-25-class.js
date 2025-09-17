class Monster {
  // 몬스터가 생성될 때(new Monster) 맨 처음 실행되는 부분 (생성자)
  // 몬스터의 이름과 체력을 받아서 초기 상태를 설정한다.
  constructor(name, hp) {
    this.name = name; // this는 '새로 만들어질 몬스터 객체'를 가리킨다.
    this.hp = hp;
    console.log(`[${this.name}](HP: ${this.hp})가 나타났다!`);
  }

  // 몬스터가 가진 기능(메서드)
  attack(target) {
    console.log(`${this.name}이(가) ${target}을(를) 공격했다!`);
  }

  showStatus() {
    console.log(`이름: ${this.name}, 현재 HP: ${this.hp}`);
  }
}

// Monster 클래스(설계도)를 사용해서 실제 몬스터 객체(인스턴스)를 만든다.
const goblin = new Monster("고블린", 100);
const orc = new Monster("오크", 200);

// 각 몬스터의 기능을 사용해본다.
goblin.showStatus(); // 이름: 고블린, 현재 HP: 100
orc.showStatus(); // 이름: 오크, 현재 HP: 200

goblin.attack("오크"); // 고블린이(가) 오크을(를) 공격했다!
