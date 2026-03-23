// console.log("kajal");
// let n= prompt("enter a number");
// if(n%5==0){
//     console.log(n," no is divisible by 5");
// }
// else{
//     console.log("no is not divisible by 5");
// }



// btn toggle method 1

// let tgbtn = document.querySelector(".btn");
// let currentnode="light";
// tgbtn.addEventListener("click",() =>{
//     if(currentnode==="light"){
//         currentnode="dark";

//         document.querySelector("body").style.backgroundColor="black";
//     }
//     else{
//         currentnode="light";

//         document.querySelector("body").style.backgroundColor="white";

//     }


// });



// btn toggle method 2

// let tgbtn = document.querySelector(".btn");

// let body=document.querySelector("body");
// let currentnode="light";
// tgbtn.addEventListener("click",() =>{
//     if(currentnode==="light"){
//         currentnode="dark";

//         body.classList.add("dark");
//         body.classList.remove("light");
//     }
//     else{
//         currentnode="light";
//          body.classList.add("light");
//          body.classList.remove("dark");

//     }


// });

// method 3


// let tgbtn=document.querySelector(".btn");
// let body=document.querySelector("body");
// tgbtn.addEventListener("click",()=>{
//     body.classList.toggle("dark");
// });


// create a button and make color =white and backgrnd=red and insert the button as the first element in the body tag

// let newbtn=document.querySelector("button");
// newbtn.innerText="click me";
// newbtn.style.color="green";
// newbtn.style.backgroundColor="red";
// document.querySelector("body").prepend(newbtn)


/* create a para have some class and css properties, now create the new class in css and try to append this class in p tag  */

// let para=document.querySelector("p");
// para.classList.add("newclass");


// take array as input from the user and print it on the webpage

// let n=Number(prompt("enter the no. of element"));
// let arr=[];
// for(let i=0;i<n;i++){
//     arr.push(Number(prompt(`eneter the element,${i+1}`)));
// }
// console.log(arr);
// console.log("hello");
// let box=document.querySelector(".box");
// // for(let i=0;i<n;i++){
// //     box.innerText+=arr[i]+"\n";

// // }

// for (let i = 1; i <= n; i++) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
        
//         row += "* ";
//     }
//     box.innerText+=row+"\n";
// }



// class and objects


// let Data="new data which is secret";
// class User{
//     constructor (name,email){
//         this.name=name;
//         this.email=email;
//     }
//     viewdata(){
//         console.log("your data is ",Data);
//     }
// }
// let std1=new User("xyz","xyz@email.com");
// let std2=new User("abc","abc@email.com");
// let teacher=new User("dean","dean123");
// teacher.viewdata();
// std1.viewdata();



// let Data="new data which is secret";
// class User{
//     constructor (name,email){
//         this.name=name;
//         this.email=email;
//     }
//     viewdata(){
//         console.log("your data is ",Data);
//     }
// }
// class admin extends User{
//     constructor (name,email){
//         super(name,email);

//     }
//     editdata(){
//         Data="new data";
//     }

// }
// let std1=new User("xyz","xyz@email.com");
// let std2=new User("abc","abc@email.com");
// let teacher=new User("dean","dean123");
// teacher.viewdata();
// std1.viewdata();
// let admin1=new admin("adminname","admin123");
