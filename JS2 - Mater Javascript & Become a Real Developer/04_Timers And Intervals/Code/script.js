
// setTimeout - ye ek baar chalta hai
setTimeout(function(){
    console.log("heloo");
    
}, 5000)


// clearTimeout 
let tm = setTimeout(function(){
    console.log("hey");
    
}, 5000)

clearTimeout(tm);



// setInterval - ye repeat hota hai
setInterval(function(){
    console.log("heloo");
    
}, 5000)


// clearInterval
let si = setInterval(function(){
    console.log("heloo");
    
}, 5000)

clearInterval(si);

