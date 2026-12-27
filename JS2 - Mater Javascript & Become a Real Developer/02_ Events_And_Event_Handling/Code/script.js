// let h1 = document.querySelector("h1");
// h1.addEventListener("click", function(){
//     h1.style.color = "red";
// });

// let p = document.querySelector("p");
// p.addEventListener("click", function(){
//     p.style.color = "green";
// });

// // add event listener
// let p = document.querySelector("p");

// function dblclick(){
//     p.style.color = "yellow";
// }

// p.addEventListener("dblclick", dblclick );

// // remove event listener
// p.removeEventListener("dblclick", dblclick);

// // input
// let input = document.querySelector("input");

// input.addEventListener("input", function(){
//     console.log("typed");
    
// })

// // access data in console
// let input = document.querySelector("input");

// input.addEventListener("input", function(evt){
//     console.log(evt.data);
    
// });

// // backspace - null (hum chahte hai ki backspace click krne pr wo count na ho as a input)
// let input = document.querySelector("input");

// input.addEventListener("input", function(evt){
//     if(evt.data !== null){
//         console.log(evt.data);
//     }    
// });

// // change
// let sel = document.querySelector("select");
// let device = document.querySelector("#device")

// sel.addEventListener("change", function(det){
//     console.log(det.target.value);
    
// })

// sel.addEventListener("change", function(){
//     device.textContent = "Device Selected";
    
// })

// sel.addEventListener("change", function(dets){
//     device.textContent = `${dets.target.value} Device Selected`;
    
// })


// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");

// form.addEventListener("submit", function(dets){
//     dets.preventDefault();

//     console.log(
//         inputs[0].value,
//         inputs[1].value,
//         inputs[2].value,
//         inputs[3].value,

//     );
    
// });



// // project - creating card - Learning submit
// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");
// let main = document.querySelector("#main");

// form.addEventListener("submit", function(dets){
//     dets.preventDefault();

//     let card = document.createElement("div");
//     card.classList.add("card");

//     let profile = document.createElement("div");
//     profile.classList.add("profile");

//     let img = document.createElement("img");
//     img.setAttribute("src", inputs[0].value)
   
//     let h3 = document.createElement("h3");
//     h3.textContent = inputs[1].value;
//     let h5 = document.createElement("h5");
//     h5.textContent = inputs[2].value;
//     let p = document.createElement("p");
//     p.textContent = inputs[3].value;
   

//     profile.append(img);
//     card.appendChild(profile);


//     card.appendChild(h3);
//     card.appendChild(h5);
//     card.appendChild(p);
//     main.appendChild(card)


//     inputs.forEach(function(inp){
//         if(inp.type !== "submit"){
//             inp.value = "";
//         }
        
//     })
// });



// // mouseover and mouseout
// let abc = document.querySelector("#abc");

// abc.addEventListener("mouseover", function(){
//     abc.style.backgroundColor = "yellow";
// });

// abc.addEventListener("mouseout", function(){
//     abc.style.backgroundColor = "red";
// });





