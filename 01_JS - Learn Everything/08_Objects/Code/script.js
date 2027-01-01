let obj = {
    name: "nitish",
    age: 22,
    khaana: "daal chawal",

};

obj.age; // access using dot
 obj['age']; // and can also be access like this.


let aa = "name";
obj['aa']; // ye tarika esliye hai aise situation ke liye kyuki obj.aa krke hum name access nhi kar skte.



// nesting and deep access
const user = {
    name: "Nitish",
    address: {
        city: "Navi Mumbai",
        pin: 400607,
        location: {
            lat: 43.7,
            lng: 99.8,
        },
    },
};

let {lat, lng} = user.address.location; // object destructuring


// loooing
let obj2 = {
    name: "nitish",
    age: 22,
    email: "nitis@gmail.com",

};

// for-in
for(let key in obj2) {
    console.log(key); // sirf key print hoga
    console.log(obj2[key]); // sirf value printt hoga
    console.log(key, obj2[key]); // key ke sath value bhi print hoga
    
};

// Object.keys - obejct ke key's ka jab array banana ho tab ye use hota hai
Object.keys(obj2);

// Object.entries - arrays of array banata hai



// Copying objects
let obj3 = {
    name: "nitish",
    age: 22,
    email: "nitis@gmail.com",

};

let objj = {...obj3}; // spread

let objjj = Object.assign({}, obj3); // object.assign


// deep clone
let obj4 = {
    name: "nitish",
    age: 22,
    email: "nitis@gmail.com",
    address: {
        city: "Navi Mumbai",
        pin: 400706,
    },

};

JSON.parse(JSON.stringify(obj4)); // deep clone - nested obj ko exact copy krne ke liye use hota hai


// optinal chaining
obj?.address?.city //agr obj me mila to acces ho jayega nhi to nhi hoyega but koi error nhi aayega agr hum ?. lgakar aise access krte hai to.

// computed properties
let role = "admin";

let obj5 = {
    name: "Nitish",
    age: 22,
    email: "nitis@test",
    [role]: "Nitish",
};





