let day = function() {
    console.log("Today is Monday");

}
day();




let day1 = function(day) {
    console.log(`Today is ${day}`);
}
day1("sunday");


let anotherDay = function(day) {
    return `Today is ${day}`;
}
  let res=anotherDay("tuesday");
  console.log(res);


  //anonymous function
let add = function(){
    let a=10;
    let b=20;
    console.log(a+b);
}
add();


//basic arrow function
let fn=()=>{
    console.log("Hello");
}
fn();


//arrow function with parameter
let msg=(name)=>{
    console.log(`my name ${name}`); 
}
msg("Selenium");

//arrow function with return value
let msg1=(name)=>{
    return `Hello ${name}`; 
}
let rest=msg1("Ramesh");
console.log(rest);


//consise arrow function with return value
let msg2=name=>`Hello ${name}`; 
let res1=msg2("Ramesh");
console.log(res1);