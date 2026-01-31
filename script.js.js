let number = 4;  

    if (number > 1) {
    console.log("Bigger than 1"); 
    }

  else if (number < 7) {  
    console.log("Smaller then 7");
 } 
 else { 
    console.log("Equal to 7 or less");
    
 }

 let day =2; 
 switch (day) {
case 1: 
console.log("Monday");
break; 

case 2:
   console.log("Tuesday");
break;
   case 3:
      console.log("Wednesday");
   break;
      case 4: 
      console.log("Thursday");
      break;
      case 5: 
      console.log("Friday");
      break;
      case 6: 
      console.log("Saturday");
      break;
      case 7:
         console.log("Sunday");
         break;
         default:
            console.log("Incorrect day");

 }

console.log("For loop:");
 for (let i = 1; i <= 5; i++) {
    console.log(i);
 }
console.log("Break at 4:");
   for (let i = 1; i <= 5; i++) {
      if (i === 4) {
         break;
      }
      console.log(i);
   }  
   console.log("Skip at 4:");
   for (let i = 1; i <= 5; i++) {
      if (i === 4) { 
         continue;
      }
      console.log(i);
   }

   let globalVar ="I'm global!"; 
   function scopeExample() {
      let localVar = "I'm local!";
      console.log(globalVar); 
      console.log(localVar);
   }
   scopeExample ();
   console.log(globalVar);

