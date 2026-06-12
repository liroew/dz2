//1
let a = +prompt('Введите 1 число:');
let b = +prompt('Введите 2 число:');
let c = +prompt('Введите 3 число:');

if (a > b && a > c) {
  number = a;
  console.log(number);
} else if (b > a && b > c) {
  number = b;
  console.log(number);
} else {
  number = c;
  console.log(number);
}

//2

let age = +prompt("Enter your age: ");
if (age > 18 && age <= 60) {
  console.log(true);
} else {
  console.log(false);
}

//3
const username = "admin";
const password = 123;

let name = prompt("Enter your username: ");
let pass = +prompt("Enter your password: ");

if (name === username && pass === password) {
  alert("Вы успешно вошли в систему");
} else {
  alert("Некорректный username или пароль");
}

//4
let a1 = 5;
let b1 = 14;
let c1 = 11;
let d1 = 8;
let f1 = 3;

let a2 = +prompt("10-5 =");
let b2 = +prompt("18-4 =");
let c2 = +prompt("4+7 =");
let d2 = +prompt("1+7 =");
let f2 = +prompt("8-5 =");

let count = 0;

if (a1 === a2) {
  count++;
}
if (b1 === b2) {
  count++;
}
if (c1 === c2) {
  count++;
}
if (d1 === d2) {
  count++;
}
if (f1 === f2) {
  count++;
}

console.log(count);

//5
let n = +prompt('Введите число:')
if (n % 2 == 0 && n % 7 == 0 ) {
    console.log('Подходит')
} else {
     console.log('Не подходит')
}

//6
let sum = +prompt('Введите сумму покупки: ')
if (sum > 5000) {
    sum = sum - (sum * 0.1);
    console.log(sum)
} else {
    console.log(sum)
}

//7
let l = prompt('Введите букву')
if (l == 'a' || l == 'e' || l == 'i' || l == 'o' || l == 'u') {
    console.log(true)
}else {
    console.log(false)
}

//8
let num = +prompt("Введи число");
let percent = +prompt("Введи процент");

number = (num*percent)/100;
console.log(number)
