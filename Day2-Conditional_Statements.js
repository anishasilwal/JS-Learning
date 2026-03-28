//1. if statement

//example1
let age=25;

if(age>18){
    console.log("You can vote!!");//it is printed only is the condition is true else not printed.
}

if(age<18){
    console.log("You cannot vote!!")//it is not printed
}


//example2

{
    let mode="dark";
    let color;

    if(mode=="dark"){
        color="blue";
    }

    if(mode=="light"){
        color="black";
    }
    console.log(color)

}


//2. if-else condition

//example1
{
    let mode="light";
    let color;

    if(mode=="dark"){
        color="blue";
    }
    else{
        color="green";
    }
    console.log(color)

}

//example2
{
    let num=25;

    if(num%2===0){
        console.log("Num is even.")
    }
    else{
        console.log("Num is odd.")
    }
}

//example3

mode='dark'
if(mode==="dark") console.log("Hello");


//3. else-if statement

{
    let age=25;

    if(age<18){
        console.log("You cannot vote.")
    }
    else if(age>20){
        console.log("You can vote.")
    }
    else{
        console.log("Define you age.")
    }
}




