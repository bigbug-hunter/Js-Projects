// Task 1
let x = 20;
let y = 58;
let z = 42;
let result = x + y + z;
console.log(`The result of of adding x + y + z = ${result}`);

//Task 2
let myAge = 24;
let amountOfSecondsInMinute = 60;
let amountOfMinutesInHour = 60;
let amountOfHoursInDay = 24;
let amountOfDaysInYear = 365;
let myAgeInSeconds =
  myAge *
  amountOfDaysInYear *
  amountOfHoursInDay *
  amountOfMinutesInHour *
  amountOfSecondsInMinute;
console.log(`My age in seconds: ${myAgeInSeconds}`);

//Task 3
let count = 42;
let userName = "42";

let countToString = count.toString();
console.log(typeof countToString + " " + countToString);
countToString = undefined;
countToString = String(count);
console.log(typeof countToString + " " + countToString);
countToString = undefined;
countToString = "" + count;
console.log(typeof countToString + " " + countToString);

let stringToNumber = Number(userName);
console.log(typeof stringToNumber + " " + stringToNumber);
stringToNumber = undefined;
stringToNumber = parseInt(userName);
console.log(typeof stringToNumber + " " + stringToNumber);

//Task 4
let a = 1;
let b = 2;
let c = "белых медведей";
console.log(`${a}${b} ${c} `);

//Task 5
let word1 = "доступ";
let word2 = "морпех";
let word3 = "наледь";
let word4 = "попрек";
let word5 = "рубило";

let lenghtWords =
  word1.length + word2.length + word3.length + word4.length + word5.length;
console.log(lenghtWords);

//Task 6

let age = 1;
let name = "String";
let isTrue = true;
console.log(`Variable age has type of ${typeof age}`);
console.log(`Variable name has type of ${typeof name}`);
console.log(`Variable isTrue has type of ${typeof isTrue}`);

//Task 7
let userInputName = prompt("Введите свое имя: ");
let userInputAge = prompt("Введите свой возраст: ");
console.log(`Привет, ${userInputName}. Твой возраст: ${userInputAge}`);

//Task 8
let a_ = 4;
let b_ = 3;

[a_, b_] = [b_, a_];
console.log(a_, b_);

//Task 9
let codeWord1 = "обернись";
let codeWord2 = "неужели";
let codeWord3 = "огурцы";
let codeWord4 = "липкие";
let codeWord5 = "?!";
let numberOfChar = 1;
console.log(
  codeWord1.charAt(numberOfChar) +
    codeWord2.charAt(numberOfChar) +
    codeWord3.charAt(numberOfChar) +
    codeWord4.charAt(numberOfChar) +
    codeWord5.charAt(numberOfChar),
);
