//Day 1

//1. Create a const object called "product" to store information.

const product={
    pname:"Parker Jotter Standard CT Ball Pen",
    color:"Black",
    rating:7002,
    price:270,
    dealavailable:true,
    offer:"5% off"
}

console.log(product);
console.log(typeof product);
console.log(product["price"]);
console.log(product["color"]="white");


//2. Create a const object called "profile" to store information.

const profile={
    username:"Shradha",
    isfollow:true,
    message:false,
    posts:195,
    followers:569000,
    following:4,
    page:"Apna College"
}

console.log(profile);
console.log(typeof profile["isfollow"]);
console.log(typeof profile.followers);


//Day 2

//Get user to input a number using prompt("Enter a number:"). Check if the number is multiple of 5 or not.

{
    let user_input=prompt("Enter a number:")

    if(user_input%5===0){
        console.log(user_input,"is multiple of 5.");
    }
    else{
        console.log(user_input,"is not multiple of 5.");
    }
}


//Write a code which can give grades to students according to their scores.

{
  let grade=prompt("Enter your grade:")

  if (grade>=80 && grade<=100){
    console.log("Grade A!!");
  }
  else if(grade>=70 && grade<=89){
    console.log("Grade B!!");
  }
  else if(grade>=60 && grade<=69){
    console.log("Grade C!!");
  }
  else if(grade>=50 && grade<=59){
    console.log("Grade D!!");
  }
  else {
    console.log("Grade F!!");
  }
}