function greet() {
    console.log("Hello");
}
greet();


function greet1(name) {
    console.log("Hello " + name);
}
greet1("Ramesh");




function greet2(name){
    let msg="Hello " + name;
    return msg;
}      

let res=greet2("Ramesh");
console.log(res);




function add(x,y){
    let sum=x+y;
    return sum;
}

let res1=add(3,5);
console.log(res1);



function code(name){
    console.log(name);
}
code("Ramesh");


function circle (pi,r){
    let area=pi*r*r;
    return area;
}
  console.log(circle(3.14,5));


  
  function circle (pi,r){
    let area=pi*r*r;
    console.log(area);
}
  circle(3.14,5);


  
  function condition(a,b){
    console.log(a==b?"True":"False");
  }
  condition(5,5);