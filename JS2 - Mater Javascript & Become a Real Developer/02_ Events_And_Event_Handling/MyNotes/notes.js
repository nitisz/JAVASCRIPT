/*

// browser mein page par koi harkat karo event raise ho jayega
// kuchh screen par ho aur aapko reaction dena ho to us waqt aapko event handle krna aana chahiye
// event mtlb hota hai kuch action hua
// event listener ka mtlb hai aapne koi action ka reaction diya

1. Event Binding: addEventListener, removeEventListener - in code

2. Common events: click, input, change, submitt, mouseover, keyup...
   
   click - in code
   input - in code
   change - change event tab chalta hai jab aapka koi input, select ya textarea
            me koi change ho jaye
   submit - in code

3. Event Object: target, type, preventDefault

4. Event bubbling and capturing 
      
      * event bubbling - jispe event aayega agar uspr listener nhi hua to humara event uske 
                         parent par listener dhudhega, aur aisa krte krte upar ki taraf move krega

                       
      jab bhi aap click karte ho ya koi bhi event raise karte ho, to aapka jo event flow do phases me chalta hai.
     
      phase 1: event top level element se neeche ki taraf aayega
      phase 2: event raised element se parent ki taraf jayega
      
      aur pahle phase 1 hoti hai.

      humesha phase 1 hi pahle chalti par vo by default off rhti hai, agr hum oose on krde to pahle 
      phase ka answer milega.

*/