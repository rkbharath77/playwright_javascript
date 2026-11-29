let person={
    'S1.no':1,
    alive:true,
    walk:function(){
        console.log("this is a walk function");
    },
    p1:{name:"john",age:20,active:true}
}

console.log(person['S1.no']);
console.log(person.p1.name);
console.log(person.p1.age);
console.log(person.p1.active);
person.walk();


function Mobile(brand,model){
    this.brand=brand;
    this.model=model;
}   

let mobile1=new Mobile("samsung","s20");
let mobile2=new Mobile("apple","iphone 14");
let mobile3=new Mobile("oneplus","nord 2");
console.log(mobile1.brand);
console.log(mobile1.model);
console.log(mobile2.brand);
console.log(mobile2.model);
console.log(mobile3.brand);
console.log(mobile3.model);

// or example2
let mobile= new Object();
mobile.name="samsung";
mobile.model="s20";
mobile.call=function(){console.log("this is a call function")};
mobile.feature={touch:true,music:"yes"};

console.log(mobile.name);
console.log(mobile.model);
mobile.call();
console.log(mobile.feature.touch);
console.log(mobile.feature.music);
