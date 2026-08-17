//Task 1

const product = {
  name: "Mikl",
  price: 10,
};

console.log(product);

delete product.name;
delete product.price;
console.log(product);

//Task 2

const car = {
  brand: "Audi",
  model: "q200",
};

const carKeys = Object.keys(car);
console.log(carKeys);
const keyToCheck = "model1";

if (carKeys.includes(keyToCheck)) console.log(true);
else console.log(`There is no key ${keyToCheck}`);

//Task 3

const student = {
  name: "John",
  age: 19,
  isHappy: true,
};

for (const key of Object.keys(student)) console.log(key);
for (const value of Object.values(student)) console.log(value);

//Task 4
const colors = {
  "ru pum pu ru rum": {
    red: "красный",
    green: "зеленый",
    blue: "синий",
  },
};

console.log(colors["ru pum pu ru rum"].red);
console.log(colors["ru pum pu ru rum"].blue);

//Task 5
let salaries = {
  andrey: 500,
  sveta: 413,
  anton: 987,
  igor: 664,
  alexandra: 199,
};
let allSalaries = 0;

for (const salary of Object.values(salaries)) {
  allSalaries += salary;
}

salaries.avarage = allSalaries / Object.keys(salaries).length;

console.log(salaries.avarage);

//Task 6

// const userLogin = prompt("Enter login: ");
// const userPassword = prompt("Enter password: ");

// const user = {
//   login: userLogin,
//   password: userPassword,
// };

// const userLoginForCheck = prompt("Enter login: ");
// const userPasswordForCheck = prompt("Enter password: ");

// if (user.login == userLoginForCheck && user.password == userPasswordForCheck)
//   console.log("Добро пожаловать");

//Task 7

//Task 8
let student1 = {
  name: "Polina",
  age: 27,
};
let student2 = {
  name: "Polina",
  age: 27,
};

if (student1.name === student2.name && student1.age === student2.age)
  student1 = student2;

console.log(student1 === student2);

//Task 9
const animals = {
  cat: {
    name: "Енчик",
    age: 3,
  },
  dog: {
    name: "Орео",
    age: 2,
  },
};

console.log(animals.bird?.name);
