//Task 1

function getSum(number) {
  let result = 0;
  for (let i = 0; i <= number; i++) {
    result += i;
  }
  return result;
}

console.log(getSum(100));

//Task 2

function getOverpaySumOfCredit(sumOfCredit) {
  let amountOfYears = 5;
  let creditRate = 0.17;
  return sumOfCredit * amountOfYears * creditRate;
}

console.log(getOverpaySumOfCredit(1000));

//Task 3

function trimString(str, startPos, endPos) {
  let bufferStr = str.split("");
  let result = "";
  if (endPos > str.length) {
    console.log("Некорректное значение последней позиции");
  } else {
    for (let i = startPos; i <= endPos; i++) {
      result += bufferStr[i];
    }
    return result;
  }
}

console.log(trimString("DimaPrudnik", 1, 7));

//Task 4

function getSumNumbers(number) {
  let result = 0;
  let numbers = String(number).split("");
  for (let i = 0; i < numbers.length; i++) {
    result += parseInt(numbers[i]);
  }
  return result;
}

console.log(getSumNumbers(2022));

//Task 5

function getSumOfNumbers(a, b) {
  let result = 0;
  for (let i = a; i <= b; i++) {
    result += i;
  }
  if (a == b) return a;
  else return result;
}

console.log(getSumOfNumbers(1, 1));

//Task 6

function foo() {
  return "foo";
}

function boo() {
  return "boo";
}

function fooBoo(bool, func1, func2) {
  if (bool) return func1;
  else return func2;
}

console.log(fooBoo(true, foo(), boo()));

//Task 7

function isPossibleToBuildATriangle(side1, side2, side3) {
  if (side1 + side2 > side3 && side1 + side3 > side2 && side2 + side3 > side1)
    return true;
  else return false;
}

console.log(isPossibleToBuildATriangle(1, 2, 3));

//Task 8

//Task 9
function getAmountOfPurchase() {
  const rateOfTax = 0.1;
  const mobilePrice = 500;
  const accesoryPrice = 50;
  let userInputBalance = Number(prompt("Enter your balance: "));
  while (userInputBalance > 0) {
    console.log(`Your current balance: ${userInputBalance}`);
    showPrices(mobilePrice, accesoryPrice, rateOfTax);
    let userInputChoice = prompt("Enter what you would like to buy: ");
    switch (userInputChoice) {
      case "0":
        console.log("Goodbye!");
        userInputBalance = 0;
        break;
      case "1":
        if (
          isEnoughtToBuyMobile(
            userInputBalance,
            getMobilePriceWithTax(mobilePrice, rateOfTax),
          )
        )
          userInputBalance -= getMobilePriceWithTax(mobilePrice, rateOfTax);
        else break;
        break;

      case "2":
        if (isEnoughtToBuyAccesory(userInputBalance, accesoryPrice))
          userInputBalance -= accesoryPrice;
        else break;
        break;
      default:
        console.log("Invalid choice");
        break;
    }
  }
}

function showPrices(mobilePrice, accesoryPrice, taxRate) {
  console.log(
    `1 - Mobile phone:${mobilePrice + mobilePrice * taxRate} with tax ${taxRate * 100}%`,
  );
  console.log(`2 - Accesory for mobile: ${accesoryPrice}`);
}

function isEnoughtToBuyMobile(userBalance, mobilePrice) {
  if (userBalance < mobilePrice) {
    console.log("You are out of money. You cant buy it");
    return false;
  } else return true;
}

function getMobilePriceWithTax(mobilePrice, tax) {
  return mobilePrice + mobilePrice * tax;
}

function isEnoughtToBuyAccesory(userBalance, accesoryPrice) {
  if (userBalance < accesoryPrice) {
    console.log("You are out of money. You cant buy it");
    return false;
  } else return true;
}

getAmountOfPurchase();
