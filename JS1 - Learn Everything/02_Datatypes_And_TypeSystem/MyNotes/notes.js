/*

1. Datatypes - data ke types

primitives -> aisi sari values jinko copy krne pr tumhe ek real copy mil jaye 
              (string, number, boolean, null, undefined, symbol, bigint)

1. string

'' - single quotes
"" - double quotes
`` - backticks

e.g - 'nitish'


2. number

e.g - 12


3. boolean

e.g - let a = true;, let b = false;


4. null - null ka mtlb aapne jaanbujhkar koi value nhi di

e.g - let selectedstudent = null;


5. undefined - eska mtlb aapne ek variable banaya aur usey koi value nhi 
               di to jo value by defaut mili wo hai undefined

e.g - let a; -> Check in browser console you will see undefined


6. symbol - unique immutable value

future me hum koi libraries use krenge ab es case mein un libraries mein 
kai baar kucch fields hoti hai jinse similar hum bhi bana dete hai aur galti 
se humari banayi hui fields oos library ki original fields change kr deti hai

e.g - 
let u1 = Symbol("uid"); -> Check in browser
let u2 = Symbol("uid"); 

Both u1 & u2 are different


7. bigint
Go to browser console - Number.MAX_SAFE_INTEGER
                        9007199254740991 

e.g let a = 9007199254740991n;

    a + 3n; -> We got a precise value



2. reference -> inko copy krne pr real copy nhi milegi but aapko reference milega parent ka
arrays
objects
functions
[] {} ()


let a = {1,2,3};
let b = a; -> original copy nhi hoga balki a ka b ko reference milega



3. Dynamic typing - js me static typing nahi hai and yaha par hai dynamic typing hai,  
                    jiska mtlb hai aap data ko change kr skte ho kyuki yaha par dynamic d
                    ata types hai

baki sabhi language mein:
int a = 12;
a = true;  --> THIS IS WRONG IN STATIC TYPING

js mein:
let a = 12;
a = ture; --> JS ME YE ALLOWED HAI


4. typeof quirks (e.g   typeof null === 'object')



5. Type coercion (== vs ===) - concept hai jisme aapka ek type automatically convert ho jayega

e.g - 

"5" + 1 = 51 -> here "5" is a string and 1 is a number but jb hum dono ko add karenge 
                to js 1 ka type coercion krke oose string bna dega aur dono ka concatenation 
                hokr result aata hai 51, kyuki add symbol(+) do kaam kr skta hai, addition 
                and concatenation.

but,

"5" - 1 = 4 -> kyuki (-) symbol sirf ek hi kaam krta hai, subtract krne ka



6. Truthy vs Falsy values

aisi sari values - 0 false "" null undefined NaN document.all --> ye sab falsy values hai
rest all - truthy value

Notes - kisi bhi value ke aage !! mark laga kr browser me check kr skte hai ki wo 
        truthy hai ya falsy

!!nul
false


*/