 //This is a single line comment
 console.log("Hi I am single line comment!!")

 /*
   This is a 
   multi-line
   comment.
 */
console.log("Hi I am multiline comment!!")

//Operators in JS

//1.Arithmetic Operators
{
let c= 10;
let f=12;
let sum=c+f//addition
console.log("Sum is",sum);
}

{
let c= 10;
let f=12;
let sub=c-f; //subtraction
let div=c/f; //division
let mul=c*f; //multiplication
let mod=c%f; //modulus
let exp=c**f; //exponentiation

console.log("c=",c ," & f= " ,f);
console.log("Sub is",sub);
console.log("Division is",div);
console.log("Multiplication is",mul);
console.log("Modulus is",mod);
console.log(exp);
}

//2.Unary Operators
{
let c=120;
let f=67;    

console.log("c++=",c++);//postincrement that increase the value
console.log(c);//then prints the incremented value
console.log("++c=",++c);//preincrement
console.log("--f=",--f);//predecrement
console.log("f--=",f--);//postdecrement
}


//3. Assignment Operators
{
  let a=5;
  let b=2;

  a+=4; //a=a+4
  console.log("a=",a);

  a-=4; //a=a-4
  console.log("a=",a);

  b*=4; //b=b*4
  console.log("b=",b);
  
  b/=4; //b=b/4
  console.log("b=",b); 

  b**=4; //b=b**4
  console.log("b=",b); 
}

//4.Comparison Operator
{
  let a=5;
  let b=2;
  console.log("5==2",a==b); //equal to
  console.log("5!=2",a!=b); //not equal to
  console.log("5>2",a>b);//greater than
  console.log("5>=2",a>=b);//greater than or equal to
  console.log("5<2",a<b);//smaller than
  console.log("5<=2",a<=b);//smaller than or equal to
}

{
  let a=5; //number
  let b="5";//string
  console.log("5==='5'",a===b);//equal to & type
  console.log("5!=='5'",a!==b);//not equal to & type
}

//5.Logical Operators
{
  let a=15;
  let b=20;

  let cond1= a>b;//false
  let cond2=a<b//true

  console.log("cond1 && cond2=",cond1 && cond2);
  console.log("cond1 || cond2=",cond1 || cond2);
  console.log("!cond1=",!cond1);
  console.log("!cond2=",!cond2);
}

{
  let x="55";
  let y=55;
  console.log("x==y",x==y);//used for comparing two variables, but it ignores the datatype of variable.
  console.log("x===y",x===y);//used for comparing two variables, but this operator also checks datatype and compares two values. 
}

//6. Ternary Operators

{
  let num=100;

  const result=num>55 ? "Greater than 100" : "Less than 100";
  console.log(result);
}