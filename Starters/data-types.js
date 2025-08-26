// ? JS has 8 data types
// divided into:
// -> Primitive types
// 1. Number - Integers and floating-point numbers
let age = 25;
let price = 99.99;
let negative = -10;
let infinity = Infinity;
let notANumber = NaN;
// Important: JavaScript has only ONE number type
console.log(typeof 42); // "number"
console.log(typeof 3.14); // "number"
console.log(typeof NaN); // number
console.log(NaN === NaN);
// 2. String - Text data
let name = "John";              // Double quotes
let city = 'Nairobi';           // Single quotes
let template = `Hello ${name}`; // Template literals (ES6)
// Strings are immutable
let str = "Hello";
str[0] = "h";                   // Won't work
console.log(str[1]);               // Still "Hello"
// 3. Boolean - true/false values
let isActive = true;
let isComplete = false;

// Falsy values (convert to false)
console.log(Boolean(0));        // false
console.log(Boolean(""));       // false
console.log(Boolean(null));     // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));      // false
// 4. Undefined - Variable declared but not assigned
let x;                          // Declared but not assigned
console.log(x);                 // undefined
console.log(typeof x);          // "undefined"

function test() {}
console.log(test());            // undefined (no return statement)
// 5. Null - Intentional absence of value
let data = null;                // Intentionally empty
console.log(typeof null);       // "object" (this is a known bug!)

// Difference between null and undefined
console.log(null == undefined);  // true (loose equality)
console.log(null === undefined); // false (strict equality)
// 6. Symbol - Unique identifiers (ES6+)
let sym1 = Symbol('description');
let sym2 = Symbol('description');
console.log(sym1 === sym2);     // false (always unique)

// Use case: Object property keys
let obj = {};
obj[sym1] = "value1";
obj[sym2] = "value2";
console.log(obj);               // Both properties exist
// 7. BigInt - Large integers beyond Number.MAX_SAFE_INTEGER (ES2020)
let bigNumber = 1234567890123456789012345678901234567890n;
let anotherBig = BigInt("1234567890123456789012345678901234567890");

console.log(typeof bigNumber);  // "bigint"

// Cannot mix with regular numbers
// console.log(bigNumber + 10); // TypeError!
console.log(bigNumber + 10n);   // Works!
// -> Non-Primitive Data Type (1 type)
// 8. Object - Collections of key-value pairs (includes arrays, functions, dates, etc.)
// Objects
let person = { name: "John", age: 30 };

// Arrays (special type of object)
let numbers = [1, 2, 3, 4];
console.log(typeof numbers);    // "object"

// Functions (special type of object)
function greet() { return "Hello"; }
console.log(typeof greet);      // "function"

// Dates (objects)
let now = new Date();
console.log(typeof now);        // "object"
// Key Differences: Primitive vs Non-Primitive
// Primitive Types:

// Immutable - Cannot be changed
// Passed by value - Copy is created
// Stored in stack - Faster access
let a = 10;
let b = a;      // Copy of value
a = 20;
console.log(b); // Still 10
// Non-Primitive Types:

// Mutable - Can be changed
// Passed by reference - Reference is shared
// Stored in heap - Dynamic memory
let obj1 = { name: "John" };
let obj2 = obj1;        // Reference copied
obj1.name = "Jane";
console.log(obj2.name); // "Jane" (both point to same object)
// Q1: "How do you check data types in JavaScript?"
// typeof operator (most common)
console.log(typeof "hello");    // "string"
console.log(typeof 42);         // "number"
console.log(typeof true);       // "boolean"

// For objects, be more specific
console.log(Array.isArray([])); // true
console.log([] instanceof Array); // true

// Better object checking
console.log(Object.prototype.toString.call([])); // "[object Array]"
console.log(Object.prototype.toString.call({})); // "[object Object]"
// Q2: "What's the difference between == and ===?";
// == (loose equality) - performs type coercion
console.log(5 == "5");          // true
console.log(null == undefined); // true
console.log(0 == false);        // true

// === (strict equality) - no type coercion
console.log(5 === "5");         // false
console.log(null === undefined); // false
console.log(0 === false);       // false