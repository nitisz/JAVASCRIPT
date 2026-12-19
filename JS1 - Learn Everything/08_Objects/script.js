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
