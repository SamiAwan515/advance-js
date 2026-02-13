// call
// This is used to connect or take value with other object(connect them).
// when function is work in obj so function is called a methode.

// 1) object
// const obj1={
//     name:"M.SAMI ZAHID",
//     course:"Modern Web & App Development",
//     batch:18,
//     Timing: "9 - 11",
//     method: function () {
//       return  this.name +", "+ this.course+", "+this.batch+", "+this.Timing;        
//     }
// }
// // 2) object

// const obj2={
//    name:"Rehan",
//    course:"Modern Web & App Development",
//    batch:20,
//    Timing: "1 - 3"
// }
// // 3) object

// const obj3={
//    name:"Ali",
//    course:"Modern Web & App Development",
//    batch:22,
//    Timing: "9 - 11"
// }
// calling obj

// let result =obj1.method.call(obj2)
// console.log(result)

// call() vs Normal Function Call:-

// Example:-
// function showName() {
//   return this.name;
// }

// const person = { name: "samo" };

// console.log(showName()) 
// console.log(showName.call(person))

// Without call(), this is not the person object.
// With call(), this is set explicitly.


// Apply


const obj1={
   name:"ali",
   fname:"khan",
   met: ()=> {
      
   }
}