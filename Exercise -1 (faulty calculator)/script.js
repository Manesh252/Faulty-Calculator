let random = Math.random();
let a = +prompt("Enter first number : ");
let c = prompt(
  "Enter Operation to be performed on these 2 numbers : + , - , % , / , * "
);
let b = +prompt("Enter second number : ");
console.log(random);
let obj = {
  "+": "-",
  "-": "+",
  "*": "/",
  "/": "*",
};
if (random > 0.1) { //if randomnumber > 0.1
  console.log(`result is ${eval(`${a}${c}${b}`)}`);
} else {
  c = obj[c];
  console.log(`result is ${eval(`${a}${c}${b}`)}`); // ✅ "5+3" = 8
}
