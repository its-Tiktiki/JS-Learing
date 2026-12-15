for(let i = 1; i <= 5; i++){
    console.log(i);
}

// for-of loop

let str = "JavaScript";
for(let i of str){
    console.log(i);
}

// for-in loop - for objects
const student = {
    Name: "Arpa",
    roll: 224623,
    age: 19,
    cgpa: 3.95,
}

for(let i in student){
    console.log(student[i]);
}

var st = 10;

while(st > 0){
    console.log(st);
    st--;
}