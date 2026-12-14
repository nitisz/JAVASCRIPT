/*

Loops - repeat karne ko loop kahte hai

1 1 1 1 1 1 1 1 1
1 2 3 4 5 6 7 8 9  -> yaha pr bhi repeatation ho rha hai...print ka

kaha se jana hai, kaha tak jana hai, kaise jana hai
- for 

kaha se jana hai, kab rukna hai, kaise jana hai
- while



1. for loop

Syntax:
for(start; end; change;) {

}

e.g: print 1 - 100

for(let i = 1; i <= 100; i++) {
    console.log(i);   
}



2. while loop

Syntax:

start
while(end) {
    //code
    change
}

e.g: 1 se tab tak print kro jab tak 32 na aa jaye

let i = 1;

while(i < 33 ) {
    console.log(i);
    i++
}




3. do while loop

Syntax:

do {

} 
while {

}

e.g:
let i = 1;

do{
    console.log(i);
    i++;
}
while(i < 20)

- yaha pr while ka condition galat hone pr bhi loop at least ek baar chalega



4. break - break loop ko stop krne ke liye use hota hai...see in code

e.g:
for(let i = 1; i <= 100; i++) {
    console.log(i);
    if(i === 32) {
        break;
    }
    
}



5. continue - continue iteration ko skip krne ke liye use hota hai...see in code

e.g:
for(let i = 1; i <= 100; i++) {
    console.log(i);
    if(i === 32) {
        continue;
    }
    
}












*/