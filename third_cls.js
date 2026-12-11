console.log("third day of JavaScript learning");

const profile = {
    username: "arpa",
    isFollow: false,
    followers: 100,
    following: 30
}

console.log(typeof profile)
console.log(typeof profile.username)

// conditional statments practice

let mode = "purple";
let color;

if(mode === "dark"){
    color = "black";
}
else if(mode === "purple"){
    color = "purple";
}
else{
    color = "white";
}

console.log(color);


// ternary operator 

let age = 18;
console.log(age > 18? "adult": "not adult");


// switch

const fruit = "Mango";
switch(fruit){
    case "Apple":
    case "Orange":
        console.log(fruit);
        break;
    case "Mango":
        console.log("This is Mango!")
        break;
    default:
        console.log("An unknown fruit");
}
