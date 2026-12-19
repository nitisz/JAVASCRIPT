
let arr = [1, 2, 3, 4, 5];

arr[2] = 12; //modify above array


// array methods - push, pop, shift, unshift, splice, slice, reverse, sort
let arr2 = [1, 2, 3, 4, 5];

arr2.push(1729); //add value in last
arr2.pop(); // remove value from last
arr2.shift(); // remove value from start
arr2.unshift(0); // add value at start
arr2.splice(2, 1); // 2nd index se 1 value remove krni hai
let newarr = arr2.slice(0, 3);  
arr2.reverse(); // reverse array

let arr3 = [43, 12, 53, 54, 11];
let sr = arr3.sort(function(a, b) { //sort me function use hota hai
    return a - b; // ascending order me arrange ho jayega
});



let arr4 = [34, 56, 6, 77, 88];
// for-each
arr4.forEach(function (val) {
  console.log(val);
});

// map
let newarr2 = arr4.map(function(val){
    return 12;
}); // Output me new array me 12 aayega har ek index par

// filter
let newarr3 = arr4.filter(function(val) {
   if(val > 50) return true; 
});

// reduce
let ans = arr.reduce(function(accumulator, val) {
    return accumulator + val;
}, 0);

// find, some, every - study about it





let arr5 = [1, 2, 3, 4, 5];
// destructuring
let [a, b] = arr; // array ki value ko bahar nikal rhe hai aur usko variable me save kr rhe hai

// spread
let arrr = [...arr]; // arr5 ki sari values uthao aur yaha par spread kr do









