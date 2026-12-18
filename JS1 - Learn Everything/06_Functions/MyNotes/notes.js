/*

what why how
what is function ?


agr code likh diya to wo turant chal jata hai
console.log("hey"); -> ye code turant chal jayega

but hum chahte hai ki code turant na chale -> ye hum function ka use krke kr skte hai

function dance() {
    console.log("hey");
}

upr humne kuch print krne ka function bna diya.

ab hum function ko call krke jab chahe aur jitni baar chahe oose run kr skte hai...

dance(); -> function ko aise call krte hai.




1. Way to create function

1. function declaration
function hny() {
    console.log("Happy New Year");
}

hny();


2. function expression
let fnc = function(){
    console.log("heyyyy");
    
}

fnc();

3. fat arrow function
let fnc2 = ()=> {
    console.log("helooooo");
    
}

fnc2();



2. Paramters & Arguments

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



3. Default , rest and spread parameters

1. default paramter
function add(v1 = 0, v2 = 0){
    console.log(v1, v2);
    
}

add(); // 0


2. rest parameter 
function abcd(...val) {
    console.log(val);
    
}

abcd(1, 2, 3, 4, 5, 6);

- jab argument kai sare ho to hume utne hi parameter banane padenge, issey banchn ke liye rest ka use krte hai, agr ... function ke parameter space me lage to wo rest operator hai.



4. return values and early return
- return ka mtlb jaha se aaye ho wahi daal denge


5. First class functions
- functions ko values ki treat kr skte hai


6. Higher order function 
- hof wo function hota hai jo ki return kare ek function ya fir accept kre ek function apne parameter me


7. Pure vs Impure Function 
- aisa function jo ki bahar ki value ko na badle wo hai pure fnc.
- aisa function jo bahar ki value ko badal de wo hai impure fnc.


8. Closures and Lexical Scoping
- closure -> ek fnc jo return kare ek aur fnc, aur return hone wala fnc hamesha youse krega parent fnc ka koi variable.
- lexical scoping -> in code


9. IIFE (Immediately Invoked Function Expressions) - in code


10. Hoisting difference between declaration and expression - in code













*/