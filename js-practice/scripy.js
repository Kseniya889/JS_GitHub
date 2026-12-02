// const myName = "Kseniya";
// console.log(myName);

// let lessons = 6;
// console.log(lessons);
// lessons = 3;
// console.log(lessons);


// myName= "Yulia";
// console.log(myName);

// let price = 30;
// let quantity = 120;
// let total = price * quantity;
// console.log(`Разом: ${total}`)



//  let stringValue = "text";
//  let numberValue = 35;
//  let booleanValue = true;
//  let nullValue = null;
//  let undefinedValue;

// console.log(typeof stringValue);
// console.log(typeof numberValue);
// console.log(typeof booleanValue);
// console.log(typeof nullValue); // що якщо значення null, то цей тип змінної є обєктом
// console.log(typeof undefinedValue);


// // "5`"+3 = =53, бо стрінг з числом - якщо не помиляюсь називається компіляція
// // "5"-3=2 при відніманні дія віднімання навіть якщо це різні типи данних

// let num = 3;
// let num1 = 8;
// console.log(num%2);
// console.log(num1%2);

// // 5 == "5" це нестрога нерівність, тому результат буде 5=5 true
// // 5==="5" це строга нерівність і 5не довірнює 5 бо різні ти даних false

// let num2 = 5;
// let num3 = "5";
// console.log(num2==num3);
// console.log(num2===num3);


// let age = 20;
// let hasTicket = true;

// if (age > 20 && hasTicket === true) {
//   console.log(true);
// } else 
//   console.log(false);

//   if (age >= 18 && hasTicket) {
//   console.log(true);
// } else 
//   console.log(false);


// let score = 10;
// score += 5;
// console.log(score);

// score -= 2;
// console.log(score);

// score *= 2;
// console.log(score);


// let score = 59.5;

// if (score >= 90) {
//   console.log("Відмінно");
// } else if (score >=75) {
//   console.log("Добре");
// } else if (score >=60) {
//   console.log("Задовільно");
// } else {
//   console.log("Незадовільно");
// }


// let number = 0;
//  if (number%2 === 0) {
//   console.log("Парне");
//  } else {
//   console.log("Непарне");
//  }



// let orderSum, discount, result;

// orderSum = 2000;

// if (orderSum>=1000) {
// discount = 0.1;
// } else if (orderSum>=500) {
// discount = 0.05;
// } else {
//   discount = 0;
// }
// result = orderSum - (orderSum * discount);

// console.log(result);


// let orderSum, discount;
// orderSum = 2000;
// if (orderSum>=1000) {
// discount = 0.1;
// } else if (orderSum>=500) {
// discount = 0.05;
// } else {
//   discount = 0;
// }
// console.log(orderSum - (orderSum * discount));



// let day = "3";

// switch (day) {
//   case 1:
//     console.log("Понеділок");
//   break;
//   case 2:
//     console.log("Вівторок");
//   break;
//   case "3":
//     console.log("Середа");
//   break;
//   case 4:
//     console.log("Четвер");
//   break;
//   case 5:
//     console.log("П'ятниця");
//   break;
//   case 6:
//      console.log("Субота");
//   break;
//   case 7:
//      console.log("Неділя");
//   break;
//   default:
//   console.log("Невірне число задано");
// }

// switch (day) {
//   case 6: 
//   case 7: 
//   console.log("Вихідний");
// }


// якщо 0, то else
// якщо "0", то if
// якщо "", то else
// якщо " ", то true
// null - else,
// undefined - else,
// [] -if

// let value = [];

// if (value) {
//   console.log("так");
// } else {
//   console.log("ні");
//   }