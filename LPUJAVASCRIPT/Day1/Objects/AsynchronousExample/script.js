// console.log("Order placed");
// let swiggy=new Promise((resolve,reject)=>{
//     let order=true;
//     setTimeout(()=>{
//     if(order){
//         resolve("Order accepted")
//     }else{
//         reject("Order rejected")
//     }
//     },2000);
// }
// )

// async function handlepromise(){
//     try{
//         let value=await swiggy
//         console.log(value);
        
//     }catch(error){
//         console.log(error);
        
//     }
// }
// handlepromise();
// console.log("Orders taken");

// console.log("i am waiting for bus");
// let transport=new Promise((resolve,reject)=>{
//     let isarrived=true;
//     setTimeout(()=>{
//         if(isarrived){
//             resolve("bus has arrived")
//         }else{
//             reject("bus has not arrived")
//         }
//     },5000);
// })
// async function handle(){
//     try{
//         let v=await transport
//         console.log(v);
        
//     }catch(e){
//         console.log(e);
        
//     }
// }
// handle();



// converting json to javascript
// let classbunk=`{
//         "students":30,
//         "Branch":"Great cse",
//         "Roomno":906
//     }`
//     let js=JSON.parse(classbunk)
//     console.log(js);


// converting javascript to JSON
// let cb={
//     student:40,
//     branch:"cse"
// }
// let jo=JSON.stringify(cb)
// console.log(jo);


// let promise1=fetch("https://fakestoreapi.com/products")
// promise1.then((response)=>{
//     // console.log(response) //response object
//     let promise2=response.json()
//     console.

// })


// console.log(document.title);
// console.log(document.body);
// console.log(document.p);


//document.getElementById()
// let paragraph=document.getElementById("para")
//     console.log(paragraph);
// let a=document.getElementsByClassName("head")
// console.log(a);


// let a=document.getElementsByTagName("h1")
// console.log(a);

// let a=document.querySelector(".head")
// console.log(a);
// let a=document.querySelectorAll("h1")
// console.log(a);