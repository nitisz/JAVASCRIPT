// function declaration
function hny() {
    console.log("Happy New Year");
}

hny();


// function expression
let fnc = function(){
    console.log("heyyyy");
    
}

fnc();

// fat arrow function
let fnc2 = ()=> {
    console.log("helooooo");
    
}

fnc2();


// paramters & arguments
function dance(v1) {
    console.log(`${v1} naach rha hai`);
    
}

dance("ghoda");
dance("hirad");
dance("bhais");

// here v1 and v2 are parameters
function add(v1, v2) {
    console.log(v1 + v2);
    
}

add(1,6) // here 1 and 6 are arguments


// default paramter
function add(v1 = 0, v2 = 0){
    console.log(v1, v2);
    
}

add(); // 0


// rest parameter
// function abcd(...val) {
//     console.log(val);
    
// }

// abcd(1, 2, 3, 4, 5, 6);


//return
// function abcd() {
//     return 12;
    
// }

// let val = abcd();
// console.log(val);
        

// concept of first class fnc
function abcd(val) {
    val();
}

abcd(function(){
    console.log("hey");
});


// higher order fnc
function abc() {
    return function() {
        console.log("nitiiiiiii");
        
    };
}

abc()();



// pure fnc
let a = 12;
function pure() {
    console.log("heeheheh");
    
}

// impure fnc
function impure() {
    a++;
}



// closure
function xyz() {
    let a = 12;
    return function() {
        console.log(a);
        
    }
}

// lexical scoping
function abcd() {
    let a = 12; // a ko banaya hai abcd to a ko pure abcd fnc me acces kr skte hai
    function defg() {
        let b = 13; // b ko banaya hai defg to a ko pure defg fnc me acces kr skte hai
        function ghij() {
            let c = 14; // c ko banaya hai ghij to a ko pure ghij fnc me acces kr skte hai
        }
    }
}


// IIFE
(function() {
    console.log("heyeeee");
    
})();


// hoisting
abcde(); // fnc banne se pahle oose use kr pa rhe hai...fnc declaration me hoisting work krti hai

// fnc declaration
function abcde() {
    console.log("heeeeeyyyee");
    
}

abcdef(); // yaha pr hoisting work nhi krega kyuki abcdef ek function expression hai (fnc ek varibale ke ander hai)

let abcdef = function() {
    console.log("heeeeeyyyee");
    
}

