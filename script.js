// let arr=[1,2,3,4,5,6,2,3];
// let num= 2;
// for(i=0;i<=arr.length;i++){
//     if(arr[i]==num){
//         arr.splice(i,1);
//     }
// }
// console.log(arr);

// const { createElement } = require("react");


// let num=287152;
// let count = 0;
// let copy = num;
// while(copy>0){
//     count++;
//     copy = Math.floor(copy/10);
// }
// console.log(count);


// let num=287152;
//  let count = 0;
// let copy =num;
// while(copy>0){
//         digit=copy%10;
//         count+=digit;
//     copy = Math.floor(copy/10);
// }
// console.log(count);

// let n=5;
// let fact=1;
// for(i=1;i<=n;i++){
//     fact*=i;
// }
// console.log(fact);

// let num=[2,3,4,5]
// let large=0;
//  for(i=0;i<=num.length;i++){
//     if(large<num[i]){
//         large=num[i]
//     }
//  }
//  console.log(large);

// function arr(){
//     arr1=[1,2,3,4,5,5,6,4];
//     num=4;
//     console.log(arr1.sort());
//     for(let i=0;i<arr1.length;i++){
//         if(num<arr1[i]){
//             console.log(arr1[i]);
//         }
//     }
// }
// arr()
// let q="_______________________________"
// console.log(q);

// function prime(){
//     let a=[2,3,4,5,6,7,8,9,2];
//     for(let i=0;i<=a[i];i++){
//         if(i%2==0){
//             console.log(a[i]);
//         }
//     }
// }
// prime()
// console.log(q);
// function odd(){
//     let a=[2,3,4,5,6,7,8,9,2];
//     for(let i=0;i<=a[i];i++){
//         if(i%2==1){
//             console.log(a[i]);
//         }
//     }
// }
// odd()

// console.log(q);
// function star() {
//     for (let i = 1; i <= 5; i++) {
//         let str = "";
//         for (let j = 1; j <= i; j++) {
//             str%2==0;
//             str+="*"
//         }

//         console.log(" " +str);
//     }
// }
// star()
// console.log(q);

// function star2() {
//     for (let i = 5; i >= 1; i--) {
//         let str = "";
//         for (let j = 1; j <= i; j++) {
//             str%2==0;
//             str+= "" + "*"
//         }

//         console.log(" " +str);
//     }
// }
// star2()


//Arrow function
// const sqr=(n)=>{
//     return n*n
// }
// console.log(sqr(5))

//setInterval
// let count=0

// let set=setInterval(()=>{
//   console.log("Hello world")
//   count++;
//     if(count==5){
//         clearInterval(set)
//     }
// },2000);





// let arr=[1,2,3,4];            //first square it ,then sum it, and find avg of it using arrow function
// let sqr=arr.map((el) =>{
//      return el*el;
// });
// console.log(sqr)
// let sum=sqr.reduce((acc,el)=>{
//     return acc+el;
// });
// console.log(sum);
// let avg= sum/arr.length;
// console.log(avg);

// let map1=[1,3,4,5,6];     // map it with +5 to each part using single line function
// let map2=map1.map((el)=>{
//     return el+5;
// });
// console.log(map2);


// let orig=["ishaq"];          // converting lowercase to uppercase using map and single line function
// let upper= orig.map((ele)=>{
//     return ele.toUpperCase();
// });
// console.log(upper);


// let double = (arr, ...args) => {         // printing the original array and double it the arguments in an array
//     return [...arr, ...args.map(ele => ele * 2)];
// };

// console.log(double([1, 2, 3], 5, 6)); 


// let obj1={            // making two object in one object
//     name1:"ishaq",
//     age1: 21,
//     person1:"Good"
// };
// let obj2={
//      name:"Maaz",
//     age: 21,
//     person:"Bad"
// };
// function MO(obj1,obj2){
//     return obj3={...obj1,...obj2}
// }
// console.log(MO(obj1,obj2));

///DOM manipualtion
// let a = document.createElement("p");
// a.textContent = "hey im red";
// a.style.color = "red";

// let b = document.createElement("h3");
// b.textContent = "hey im blue h3";
// b.style.color = "blue";

// document.body.appendChild(a); // This makes <p> visible
// document.body.appendChild(b); // This makes <h3> visible
// let innerDiv = document.createElement("div");
// innerDiv.style.border = "2px solid black";
// innerDiv.style.background = "pink";
// innerDiv.style.marginTop = "10px";
// document.body.appendChild(innerDiv);
//  // Optional: for spacing

// // 2. Create the h1 inside the div
// let innerH1 = document.createElement("h1");
// innerH1.textContent = "im in a div";
// innerDiv.appendChild(innerH1);

// // 3. Create the p inside the div
// let innerP = document.createElement("p");
// innerP.textContent = "me too";
// innerDiv.appendChild(innerP);

// // 4. Append the new div to your main container
// c.appendChild(innerDiv);


// let inp = document.createElement('input');
// inp.setAttribute("placeholder", "USERNAME");
// document.body.appendChild(inp);

// let b = document.createElement('button');
// b.innerHTML = 'Click me';
// b.setAttribute('id', 'btnid');
// document.body.appendChild(b);

// let btn2 = document.querySelector('#btnid');
// btn2.style.color = "white";
// btn2.style.backgroundColor = "blue";

// let div1 = document.createElement("div");
// div1.setAttribute('id', "div1");
// div1.innerHTML = '<u>DOM</u>';
// document.body.appendChild(div1);


// let bott=document.querySelector("#button");
// bott.addEventListener("mouseout",function(){
//     console.log("Mouse was out");
// });

// let inp=document.querySelector("input"); 
// inp.addEventListener("keypress",function(){
//     console.log("Keypress");
// });

// let inp=document.querySelector("input");
// window.addEventListener("load",function(){
//     console.log("load");
// });

// let butt=document.createElement("button");
// butt.innerText="click";
// butt.addEventListener('click',function(){
// butt.style.backgroundColor="green";
// });
// document.body.appendChild(butt);  

// let inp = document.querySelector("input");
// let h2 = document.querySelector("h2");
// inp.addEventListener("input", function() {
//       inp.value = inp.value.replace(/[0-9]/g, "");
//     h2.textContent = `your input: ${inp.value}`;

// });


/// Simple DO to List
// let inp = document.querySelector("input");
// let btn = document.querySelector("button");
// let ul = document.querySelector("ul");

// btn.addEventListener("click", function () {
//     if (inp.value.trim() !== "") {
//         let li = document.createElement("li");
//         li.textContent = inp.value;

//         // Create a delete button
//         let delt = document.createElement("button");
//         delt.innerText = "Delete";
//         delt.classList.add("delete");

//         // Add event listener to delete the li
//         delt.addEventListener("click", function () {
//             li.remove();
//         });

//         li.appendChild(delt);
//         ul.appendChild(li);
//         inp.value = ""; // clear the input after adding
//     }
// });

let h3 = document.querySelector("h3");
// let btns=document.getElementsByClassName("btn-box");
let select = ["yellow", "purple", "red", "green"];
let gameseq=[];
let user=[];
let started = false;
let level = 0;
function flashbtn(btn) {
    btn.classList.add("flash")
    setTimeout(() => {
        btn.classList.remove('flash');
    }, 250);
}
document.addEventListener("keypress", function () {
    if (started == false) {
        console.log('game started');

        started = true;
        levelup();

    }

});
function gameFlash(btn){
    btn.classList.add("gameFlash");
    setTimeout(function (){
        btn.classList.remove("gameFlash")
    },300)
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function (){
        btn.classList.remove("userFlash")
    },300)
}
function btnpressed() {
    btns=this;
    console.log(this);
    flashbtn(btns); 
    
    user.push(btns.id);
    console.log(user);
    checkans(user.length-1)
}
let btns = document.getElementsByClassName("btn-box");
for (let btn of btns) {
    btn.addEventListener("click", btnpressed);
    
}



function levelup() {
    user=[];
    level++;
    h3.innerText = "Level is " + level;
    let rand = Math.floor(Math.random() * 4); 
    let randcol = select[rand];
    let rands = document.querySelector("." + randcol);
    console.log(rand);
    gameseq.push(randcol);
    console.log(gameseq); 
    console.log(rands);
    console.log(randcol);
    flashbtn(rands);
    gameFlash(rands)
    
   
}
function checkans(idx){
    if(user[idx]==gameseq[idx]){
        if(user.length==gameseq.length){
            setTimeout(levelup,1000);
        }
    } else{
        h3.innerHTML=`Game over <br> your score is ${level} <br> Press Any key to restart`;
        let body=document.querySelector("body");
         body.style.backgroundColor="red";
        setTimeout(function(){
            body.style.backgroundColor="white";
        },300);
        reset();
    }
}
function reset(){
    gameseq=[];
    user=[];
    level=0;
    started=false;
}

