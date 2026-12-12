// var, let, const - line-by-line comparision:

a = 12; // it works...but not appreciated 
var a;
var a = 12;

let a;
let a = 12;

// const a; --> error
const a = 12;




// Declaration and Initialization:

var a; // declare krna
var a = 12; // declare and initializ, initialize ka mtlb phli value dena






// Difference between var, let & const:

var a = 12;  
// window mein add hota hai - ye baad me samjh aayega
// function scoped hota hai
// fir se declare kr skte ho same name se aur error nhi aayega

let a = 12; // hum always let use krenge
// value change kr skte hai

const a = 3.14;
// value change nhi kr skte agr ek baar declare ho gya to





// Scope (global, block,  functional):




// Reassignment, Redeclaration:

var a = 45;
a = 38; // reassign - allowed
var a = 54; // redeclare - allowed

let b = 89;
b = 78; // reassign - allowed
// let b = 57; redeclare not allowed




// Temporal Dead Zone -> utna area jitne me js ko pta to hai ki variable exist krta hai pr wo aapko value nhi de skta


/* Hoisting -> ek variable ko jab js me banate hai to wo do hisso me tut jata hai aur uska declare part upr chala jata hai aur initialization part neeche reh jata hai

aur mera manna hai ki hoisting var, let aur const tino me hota hai - aur ye controversial chij hai


var -> hoist - undefined
let -> hoist - reference error
const -> hoist - reference error

*/







