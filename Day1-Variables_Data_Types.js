//print in javascript
console.log("This is my fisrt day of learning!!!");

console.log("I want to be a frontend developer.");

// name="Ram Sharma";
// console.log(name);

// age=24
// console.log(age);

// x=null
// console.log(x);

// y=undefined;
// console.log(y);

// isFollow= true
// console.log(isFollow);


//Variables in JavaScript

//1. var keyword

var name= "Sima Shetty";
var name ="Rima";

console.log(name);

//2. let keyword

let fullname= "Rima Shetty";
let Age=24;

console.log(fullname);
console.log(Age);


let a;//undefined value
console.log(a);//we do not initialize let variable 


//block 1
{
    let a=20;
    console.log(a);
}

//block 2
{
    let a=100;
    console.log(a);
}

//whenever there is a curly braces a new block is started. We can use same variable name for different blocks.

//3.const keyword

const num1=15;
const num2=20;
const Pi=3.14;

console.log(num1);
console.log(num2);
console.log(Pi);

//Data Types in JavaScript

//1. numerical data
let age_ofme=24; 
console.log(typeof age_ofme); //checking data type in JS

let price=120.44;
console.log(typeof price);

//2.string data
let course="JavaScript"
console.log(typeof course);

//3.boolean dat
 let studying=true;
 console.log(typeof studying);

//4.undefined
let z;
console.log(typeof z);

//5.null
let w=null;
console.log(typeof w);

//6.Bigint
let q=BigInt("123");
console.log(typeof q); 

//7.Symbol
let r=Symbol("Hello!!");
console.log(typeof r);

//creating objects
//for create objects in the form of dictionary and we use the keyword 'const'
const student={
    name : "Rahul",
    age: 28,
    faculty: "computer",
    ispass:true
}
console.log(student);
console.log(typeof student);
console.log(student["age"]);
console.log(student.age);

student["faculty"]="civil";
console.log(student);

student["age"]=student["age"]+2;
console.log(student);

