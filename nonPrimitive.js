// array only store values
let arr = [10, 29.2, "arpa", true, null, 123n, 'sym', Symbol("id")]; // array can store multiple values of different datatypes
console.log(arr);

// object stores key value pair
let obj = { name: "arpa", age: 19, category:'student'};
console.log(obj);

// function

let s = function add(){
    return "hello";
}

console.log(s); 
console.log(s());

console.log("checking type of the variables");
console.log(typeof s);
console.log(typeof arr);
console.log(typeof obj);


// non-primitive datatypes are mutable
console.log("checking mutability of non-primitive datatypes");

let a = [10, 20, 40];
a.push(50);
a[0] = 100;
console.log(a);

let object1 = {
    name: "arpa",
    age: 20
}

object1.name = "Rohan";

console.log(object1.name);
console.log(object1.age);