console.log("hi");

// variables in javascript

let name = "Arpa"; 
let age = 20;

// changing value
name = "Aronno Rahman Arpa"
age = 30;

const account = 1234; // const used to give fixed value
var address = "Jashore";
address = "Jashore, Bangladesh";

// var lets us declare the same variable multiple times
var a = 10;
var a = 20;

// let does not allow us to declare the same variable multiple times
let b = 10;
// let b = 20; // error

// printing the values of the variable
console.log(name);
console.log(age, account);
console.log(address);

if(true){
    var s = 70; // var is function scoped, so it can be accsessed outside the block
}
console.log(s);

function test(){
    var x = 11; // in function, var keyword doesnt give accsess of the variable outside the function
}

// console.log(x); // it throws error because x is not defined outside the function


// also let keyword dosen't give access of the variables outside the block

if(true){
    let y = 40;
}

// console.log(y); // invalid 

// primitive datatypes - number, float,string, boolean, null, undefined, symbol, bigint

console.log("Practice of primitive datatypes");

let number = 10; // size is 8 bit
let bigint = 12344523243423212134923891283091283091823091487431n;
let float = 20.34;
let bigfloat = 23123123123.213123;
let string = "Arpa"; // strings can be writing both inside single or double quotes
let boolean = true;
let nullvalue = null;
let undefinedvalue = undefined;
let undef; // automatically declared as undefined
// const p; // cannot be undefied 
const id1 = Symbol("id"); // symbol is a unique and immutable primitive value and may be used as the key of an Object property   
const id2 = Symbol("id"); // even if the description is same, it will be unique

console.log(number, bigint, float, bigfloat, string, boolean, nullvalue, undefinedvalue, undef);
console.log(id1);
console.log(id2);
console.log(id1 == id2); // it return false bcz Symbol creats unique value every time it is called


// non-primitive datatypes - object, array, function