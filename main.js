const calculateAverage = require("./calculateAverage");
const findTopStudent = require("./findTopStudent");
const filterFailed = require("./filterFailed");
const addLetterGrade = require("./addLetterGrade");

const grades = [
    { name: "Макар", score: 85 },
    { name: "Денис", score: 92 },
    { name: "Анна", score: 78 },
    { name: "Даша", score: 88 },
    { name: "Студент_X", score: 45 }
];

console.log("Средний балл группы:", calculateAverage(grades));
console.log("Лучший студент:", findTopStudent(grades));
console.log("Список должников (балл < 60):", filterFailed(grades, 60));
console.log("Итоговый массив с буквенными оценками:", addLetterGrade(grades));