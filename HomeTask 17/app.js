//Task 1

const isTrue = true;
const isFalse = false;
const number = 1;
const undefinedValue = undefined;
const isNull = null;

const arr = [isTrue, number, isFalse, undefinedValue, isNull];

for (let i = 0; i < arr.length; i++) {
  console.log(typeof arr[i]);
}

//Task 2
let height = 15;
let width = 20;

if (height > width) {
  console.log(height);
} else {
  console.log(width);
}

//Task 3
for (let i = 1; i < 20; i++) {
  if (i % 3 == 0) console.log(i);
}

//Task 4
let key = true;
let documents = true;
let pen = true;
let apple = false;
let orange = true;

let shouldGoToWork = false;

if (key && documents && pen && (apple || orange)) {
  shouldGoToWork = true;
}

if (shouldGoToWork) console.log("На работу идти можно!");
else console.log("На работу идти нельзя!");

//Task 5

// const userInputNumber = prompt("Введите число: ");
// if (userInputNumber % 3 == 0 && userInputNumber % 5 == 0) console.log("FizBuz");
// else if (userInputNumber % 5 == 0) console.log("Fiz");
// else if (userInputNumber % 3 == 0) console.log("Buz");
// else console.log("Abrakadabra");

//Task 6

// const userInputAge = prompt("Введите возраст: ");
// if (userInputAge > 16 && userInputAge < 18)
//   console.log("Можешь выкурить сигаретку, только маме не говори");
// else if (userInputAge >= 18) console.log("Попей пивка");
// else if (userInputAge < 18) console.log("Пей колу");

//Task 7

// let isValid = false;

// while (!isValid) {
//   let userInputSide = prompt(
//     "Введите сторону света, которую вы хотите посетить: ",
//   );
//   switch (userInputSide) {
//     case "юг":
//       console.log("на юг пойдешь счастье найдешь");
//       isValid = true;
//       break;
//     case "север":
//       console.log("на север пойдешь много денег найдешь");
//       isValid = true;
//       break;
//     case "запад":
//       console.log("на запад пойдешь верного друга найдешь");
//       isValid = true;
//       break;
//     case "восток":
//       console.log("на восток пойдешь разработчиком станешь");
//       isValid = true;
//       break;

//     default:
//       console.log("Не понял, куда ты хочешь!");
//   }
// }

//Task 8
let result = "";
let userInput = "пОлИнА нАбЕрЕжНаЯ";
userInput = userInput.toLocaleLowerCase();

for (let i = 0; i < userInput.length; i++) {
  if (i == 0) result += userInput[i].toLocaleUpperCase();
  else if (userInput[i] == " ") {
    var numberOfSpace = i;
    let buffer = userInput[i + 1].toLocaleUpperCase();
    result += " " + buffer;
  } else if (i == numberOfSpace + 1) continue;
  else result += userInput[i];
}
console.log(result);

// let userInput = "пОлИнА нАбЕрЕжНаЯ";
// const result = userInput
//   .toLocaleLowerCase()
//   .split(" ")
//   .map((word) => word.charAt(0).toLocaleUpperCase() + word.slice(1))
//   .join(" ");

//Task 9

let isContinue = true;
let result1 = "";
//const userInputNumberForOperation = prompt("Введите число: ");
while (isContinue) {
  isContinue = false;
}

//Task 10

let result2 = "";
for (let i = 0; i < 6; i++) {
  result2 += "#";
  console.log(result2);
}
