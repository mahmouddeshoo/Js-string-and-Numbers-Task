/*
task 1 
خذ اسم المستخدم وسنه من المستخدم.
احسب الفرق بين السنة الحالية وسنه ميلاده، واطبع رسالة بالشكل:
"Hello Ahmed, you are 23 years old!"
*/
document.write("<br>");
let userName = "Ahmad";
let birthDay = 1993;
document.write(`<h2>Hello Ahmad, you are ${2025 - birthDay} years old!</h2>`)

document.write("<br>");
document.write("* * * * * * * * * *");
/*
task 2

خذ رقم عشري من المستخدم (زي 5.7489)
اطبع الجزء الصحيح لوحده، والجزء العشري لوحده.
*/
 let num = 5.765;
 let integerPart= Math.floor(num);
 let dicemalPart= num - Math.floor(num);
 document.write("<br>");
document.write(`<h2>${integerPart}</h2`);
 document.write("<br>");
document.write(`<h2>${dicemalPart.toPrecision(3)}</h2`);
 document.write("<br>");



document.write("<br>");
document.write("* * * * * * * * * *");

/*
task 3 

عمل لوب للارقام من 1 الي 30 وطباعة الأرقام الزوجية فقط
*/


let evenNum = 30;
 
for(let i = 1; i <= evenNum; i++){
 if(i % 2 == 0){
    console.log(i);
 }
} 