// localStorage
// store kaise kare - setItem
// data fetch kaise kare - getItem
// remove kaise kare - removeItem
// update kaise kare - setItem


localStorage.setItem("name", "nitish");

let val = localStorage.getItem("name");

localStorage.removeItem("name");



// sessionStorage

sessionStorage.setItem("name", "nitisha")


// cookies
// browser me chhota data use krne ke liye cookies ka istemaal hota hai
// cookies ~4kb
// localStorage, sessionStorage ~5mb


// cookies mein jo bhi data store karoge wo data page reload par automatically server par jayega
   
let c = document.cookie = "email=nitish@gmail.com"; // save cookie like this


// JSON
localStorage.setItem("friend", JSON.stringify(["deepak", "ankit", "satyam"])); 

// JSON.stringify - string banane ke liye use hota hai, jaise yaha par ek array ko string bnakar 
//                  store kar rhe hai, kyuki localstorage me array ya object ko directly store 
//                  nhi kar skte.
// JSON.parse - string se uske natural form me lane ke liye JSON.parse ka use karte hai