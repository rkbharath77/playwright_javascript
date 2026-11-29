let mobile={
    colour: "black",
    type: "android",
    wireless: true,
    quantity: 1,
    call: function(){
        console.log("this is a call function");
    },
    message: function(){
        console.log("this is a message function");
    }
};

console.log(mobile.colour);
console.log(mobile.type);
console.log(mobile.wireless);
console.log(mobile.quantity);
mobile.call();
mobile.message();


//
let hotel={
    1: "w/o_AC",
    2: "w/AC",
    3: "pool",
    'roof top': "Bar is available",
    "italian reastaurant":function(){
        console.log("this is a getting prepaired");
    }