// let reg = /kit/;
// let s = 'this is a string';
// console.log(reg.test(s)); // true 
// console.log (s.match(reg)); // str

//let reg_all = /is/gi; 
// let reg_one = /is/ig;
// let s = 'THIS is a string'; 
// //let matches_all = s.match(reg_all); // вернет массив из всех фрагментов, которые соответствуют шаблону
// let matches = s.match(reg_one); // вернет первый фрагмент, который соответствует шаблону
// //if (matches_all) document.write(matches_all); // IS,is 
// if (matches) console.log(matches); // IS

// let reg = /[^bcr]at/;

// let text = 'hat';
// console.log(reg.test(text)); 
// console.log (text.match(reg)); 

var reg_this = /^this/; 
var reg_apple = /apple$/; 
let regPassword = /^[\w\*]{8,20}$/;
var reg_4 = /\b\w{5}\b/g; 
var s = 'this is a book and a crab apple'; 
// if (reg_this.test(s)) {
  var matches = s.match(reg_4);
  if (matches) console.log(matches);//this,book 
// }

console.log(reg_apple.test(s)); 

let pass="219815865+";
console.log(regPassword.test(pass)); 