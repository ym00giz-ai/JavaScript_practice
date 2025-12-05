
console.log('Q1');

let nickname = '山下';
let age = 23;

console.log('私のニックネームは' + nickname + 'です。年齢は' + age + '歳です。');

console.log('Q2');
let languages = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];

let templateText = `私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`;

console.log(templateText);

console.log('Q3');

let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};

console.log(user.age);

console.log('Q4');

let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

console.log(playerList[1].favorites[1])

console.log('Q5');

let total = playerList[0].age + playerList[1].age + playerList[2].age;
function average() {
  console.log(total / playerList.length);
}

average();

console.log('Q6');

function sayHello() {
  console.log('Hello')
}
sayHello();

let sayWorld = function() {
  console.log('World');
}

sayWorld();

console.log('Q7');

// let user = {
//   name: 'John',
//   age: 26,
//   bloodType: 'A',
//   favorite: 'card',
// };

user.birthday = '2000-09-27';
user.sayHello = function() {
  console.log('Hello！');
}

user.sayHello();

console.log('Q8');

let calc = {};

calc.add = function(x, y) {
  let add = x + y;
  console.log(add);
}
calc.add(3, 4);

calc.subtract =function(x, y) {
  let subtract = x - y;
  console.log(subtract);
}
calc.subtract(20, 10);

calc.multiply = function(x, y) {
  let multiply = x * y;
  console.log(multiply);
}
calc.multiply(7, 7);

calc.divide = function(x, y) {
  let divide = x / y;
  console.log(divide);
}
calc.divide(25, 5);

console.log('Q9');

calc.remainder = function(x, y) {
  let remainder = x % y;
  return remainder;
}
let x = 5;
let y = 3;
console.log(x + 'を' + y + 'で割った余りは' + calc.remainder(x, y) + 'です。');

console.log('Q10');

function foo() {
  let x = 1;
}
console.log(x);

//回答：変数xを定義している場所がfooという関数のため、スコープ外であるfoo関数の外では参照できない。

console.log('応用編Q1');
let random = Math.floor(Math.random() * 10);
console.log(random);

console.log('応用編Q2');
function callback() {
  console.log('Hello World!');
};
setTimeout(callback, 3000);

console.log('応用編Q3');
let num =-1;

if (num === 0) {
  console.log('num is 0');
} else if (num <= 0) {
  console.log('num is less than 0');
} else {
  console.log('num is greater than 0');
}

console.log('応用編Q4');
let  numbers = [];

for (let i = 0; i < 99; i++){
  numbers[i] =i;
}
console.log(numbers);

console.log('応用編Q5');
let mixed = [4, '2', 5, '8', '9', 0, 1];

for (let i = 0; i < mixed.length; i++) {
  if (typeof mixed[i] === 'number' && mixed[i] % 2 == 0) {
    console.log('even')
  } else if (typeof mixed[i] === 'number' && mixed[i] % 2 == 1) {
    console.log('odd')
  } else {
    console.log('not number')
}}