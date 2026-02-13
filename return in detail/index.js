// return explanation
// Important rule to remember
// return does two things:

//1) Sends a value back
//2) Stops function execution


// function sum(math,comp,bio,eng,isl,urdu){
//      var add=math+comp+bio+eng+isl+urdu
//      return add;
//     }
// function percent(recieve){
//     var per= recieve/300 *100
//     document.writeln(per)
//     return recieve;
// }
//     var calling = sum(10,10,10,80,101,30)
//     // console.log(calling)
//     // document.write(calling)
//     percent(calling);

// about this 

// const student = {
//   name: "Ali",
//   age: 18,
//   getName: function () {
//    return console.log(this.name);
//   }
// };

// console.log(student.getName());

// function showThis() {
//   console.log(this);
// }

// showThis();

// const user1 = {
//   name: "Sami",
//   show: function () {
//     console.log(this.name);
//   }
// };

// const user2 = {
//   name: "Zahid"
// };
// const user3 = {
//   name: "fahad"
// };

// user1.show.call(user3);

// let obj={
//   name:"sami",
//   methods:function(){
//      console.log("message")
//     }

// }
// console.log(obj.methods)


// const obj = {
//   name: "Ahmed",
//   show: () => {
//     console.log(this.name);
//   }
// };
// obj.show();


// const obj2 = {
//   name: "Khan",
//   show1: function () {
//     console.log(this.name);
//   },
//   show2: () => {
//     console.log(this.name);
//   }
// };

// obj2.show1();
// obj2.show2();


var obj1={
    // fname:"Sami",
    // lname:"Zahid",
    m : function(fname,lname){
    return this .fname + " " + this .lname;
    }
}

const obj2={
 fname:"Ahsan",
 lname:"Sheikh"
}

const obj3={
 fname:"Fahad",
 lname:"Zafar"
}


console.log(obj1.m.call(obj3))
// .call(this)