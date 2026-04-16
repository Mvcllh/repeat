// №1
const numbers = [10, -5, 22, 0, -12, 45];
const positiveNumbers = numbers.filter(num => num > 0);
console.log("Положительные числа:", positiveNumbers);

// №2
const getSum = (arr) => arr.reduce((acc, curr) => acc + curr, 0);
console.log("Сумма массива numbers:", getSum(numbers));

// №3
const users = [
  {id: 1, name: "Ivan"}, 
  {id: 2, name: "Anna"}, 
  {id: 3, name: "Petr"}
];
const userWithId2 = users.find(u => u.id === 2);
console.log("Пользователь с id 2:", userWithId2);

// №4
const fruits = ["apple", "banana", "orange"];
const upperFruits = fruits.map(fruit => fruit.toUpperCase());
console.log("Фрукты капсом:", upperFruits);

// №5
const arr = [1, 2, 3, 4, 5, 6, 7];
const firstThree = arr.slice(0, 3);
console.log("Первые три элемента:", firstThree);