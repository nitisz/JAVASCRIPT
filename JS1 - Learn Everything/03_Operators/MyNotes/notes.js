/*

arithmetic, comparision, assignment, logical, unary, ternary

1. Arithmetic:  +  -  *  /  %  **

e.g: 
2 + 2 = 4
4 - 2 = 2
3 * 3 = 9
5 % 2 = 1 -> gives remainder
2 ** 3 = 8



2. Comparision:   ==  ===   !=   !==  <   >   <=   >=

- comaparision operator always gives a boolean result.

e.g:
12 == 13 -> false
12 == "12" -> true, not strict comparision
12 === "12" -> false, strict

12 != 13 -> true, not strict comparision
12 !== "12" -> true, strict

12 < 13 -> true
12 > 13 -> false
22 <= 22 -> true
22 >= 22 -> true



3. Assignment: =  +=  -=  *=  /=  %=

e.g:
let a = 12; ->    = value ko variable me assign krna hai

a += 3;  -> a ki value me 3 add kro aur a ko assign kro
a -= 11; -> a ki value se 11 minus kro aur bacha hua a me assign kro
a *= 2;  -> a ki value me 2 se multiply kro aur a me assign kro
a /= 2;  -> a ki value ko 2 se divide kro aur a me assign kro
a %= 3;  -> a ki value ko 3 se divide kro aur remainder ko a me assign kro



4. Logical:  &&  ||  !

e.g:
true && true -> true
false && true -> false
true && false -> false
false && false -> false

true || true -> true
false || true -> true
true || false -> true
false || false -> false

!false -> true
!!false -> false



5. Unary:  +  -  !  typeof  ++  --

e.g:
+"12" -> 12                aage + lagane number me convert ho jayega
!12   -> false             aage ! lagane se number oos number ka inverted type dekh skte hai truthy ya falsy me se
typeof 12 -> "number"      value ki type batata hai

let a = 12;
++a                        pahle value badhao fir print kro  
13

a++                        pahle value print kro fir badhao
12



6. Ternary:  ?:

    condition ? true hui ka code : false hui ka code

    e.g: 
    
    12 > 13 ? console.log("true") : console.log("false");  -> false


































*/