
// basic diclairation function

(function() {
    
    console.log("hello");
})();


//with parameter
(function(name) {
    console.log('Hello ' + name);
})("suresh");

//with return value
let val=(function() {
    return 10;
})();

console.log(val);

// parameter with return value
let msg=(function(great){
    return great;
})("Good Bye");
    console.log(msg);

    var a=10;
    (function() {
        console.log("Hello");
        console.log(a);
    })();


