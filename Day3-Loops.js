 //1. for loops

 for(let i=0; i<=5; i++){
    console.log("Hello there!!");
 }


 for(let count=1; count<=4; count++){
    console.log("Hi I am for loop!!!");
 }


 for(let count=7; count>=4; count--){
    console.log("Hi I am for loop!!!");
 }
 console.log("Count has ended....");


//calculate the sum of 1 to 5
{
let sum=0;

for(let i=1; i<=5; i++){
    sum=sum+i;
}
console.log("Sum is ",sum);

}


//calculate the sum of 1 to n
{
let sum=0;
let n=23

for(let i=1; i<=n; i++){
    sum=sum+i;
}
console.log("Sum is ",sum);
}


for(let i=1; i<=5; i++){
    console.log("Hello there!!");
 }

//console.log("i is",i); if this line is printed outside the loop then it will give an error as the value of 'i' is defined only within the for loop not outside the loop.

{
    let i=1;
    console.log(i) //we have to define the variable outside the loop again.
}


//2. while loop
{
    let i=1;
    while(i<=5){
        console.log("i is",i);
        i++;
    }
}


//3. do while
{
    let i=1;
    do{
        console.log("i is",i);
        i++;
    }while(i<=5);
}


//for-of loop
{
    let str="python"

    for(let i of str){
        console.log(str)
    }
}
