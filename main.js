const userName = "Али";
const userAge = 20;
const isStudent = true;
const emptyValue = null;
let notDefinedValue;


console.log(userName);
console.log(userAge);
console.log(isStudent);
console.log(emptyValue);
console.log(notDefinedValue);

//типы данных

console.log(typeof userName);
console.log(typeof userAge);
console.log(typeof isStudent);
console.log(typeof emptyValue);
console.log(typeof notDefinedValue);


const person = {
  name: "Али",
  age: 20,
  isStudent: true
};


console.log(`Меня зовут ${person.name}, мне ${person.age} лет.`);


const favoriteMovies = [
  "Интерстеллар",
  "Начало",
  "Матрица",
  "Властелин колец",
  "Зеленая миля"
];


console.log("любимые фильмы " + favoriteMovies);