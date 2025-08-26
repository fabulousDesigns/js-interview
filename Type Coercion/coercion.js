// Types of coercion
// Explicit coercion - We control the conversion
Number("123"); // 123
String(123); // "123"
Boolean(1); // true
// Implicit Coercion (Automatic) - JavaScript does it automatically
"5" + 3; // "53" (number → string)
"5" - 3; // 2 (string → number)
!!"hello"; // true (string → boolean)

const b = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < 10; i++) {
  setTimeout(() => console.log(b[i]), 1000);
}

for (var i = 0; i < 10; i++) {
  setTimeout(() => console.log(b[i]), 1000);
}