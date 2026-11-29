let a1 = 10; 
if (a1 <= 10) { 
    console.log("A is less or equal than 10"); 
} 


let a2 = 10; 
if (a2 > 10) { 
    console.log("A is > then 10"); 
} else { 
    console.log("A < then 10"); 
} 

 
let a3 = 0; 
if (a3 > 5) { 
    console.log("A > 5"); 
} else if (a3 > 1) { 
    console.log("A > 1"); 
} else { 
    console.log("A is 0"); 
} 


let a4 = 1; 
if (a4 >= 5) { 
    console.log("A >= 5"); 
    if (a4 >= 8) { 
        console.log("A >= 8"); 
    } else { 
        console.log("A <= 8"); 
    } 
} else { 
    console.log("A <= 5"); 
} 


let no = 3; 
switch (no) { 
    case 1: console.log("1 plate Idli"); 
    break; 
    case 2: console.log("1 plate Dosa"); 
    break; 
    case 3: console.log("1 plate Biryani"); 
    break; 
    case 4: console.log("1 plate Curd rice"); 
    break; 
    default: console.log("Not Available"); 
} 


let x = 10; 
let y = 20; 
let operation = "sub"; 
switch (operation) { 
    case "add": console.log(x + y); break; 
    case "mul": console.log(x * y); break; 
    case "div": console.log(x / y); break; 
    case "sub": console.log(x - y); break; 
    default: console.log("Not a number"); 
}
   

for(let i=1; i<5; i++){
    console.log(i);
}


let j=1;
while(j<5){
    console.log(j);
    j++;
}


let k=1;
do {
    console.log(k);
    k++;
} while(k<100);
console.log("Loop terminated");



for(let i=1; i<5; i++){
    if(i==3){
        break;
    }
    console.log(i);
}
