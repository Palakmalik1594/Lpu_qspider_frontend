// console.log("start");
// setTimeout(()=>{
//     console.log("After 4 seconds it will execute");
    
// },4000)
// console.log("End");



// console.log("Welcome to my website");
// setTimeout(()=>{

//     alert("Thank you")

// },7000)
// console.log("in process site opening");


// SetInterval
// console.log("Start");
// setInterval(()=>{
//     console.log("SetInterval example");
//     console.log("It keeps on executing after delay time");
    
    
// },4000)
// console.log("end");


// console.log("Timer started");
// let c=0;
// setInterval(()=>{
//     c++;
//     console.log("Countdown",c);
    
// },1000)


// console.log("Time and date");
// setInterval(()=>{
    // console.log(new Date());
    // console.log(new Date().toLocaleDateString());
    // console.log(new Date().toLocaleTimeString());
    
    
// },1000)

// console.log("Timer started");

// setInterval(()=>{
//     let c=0;
//     c++;
//     console.log("Countdown",c);
    
// },1000)

// console.log("Start");
// let id=setTimeout(()=>{
//     console.log("Clear interval Example");
    
// },3000)
// clearTimeout(id);
// console.log("End");


// clear Interval
// console.log("Interval start");
// let count=0;
// let id=setInterval(()=>{
//     count++;
//     console.log("Counter: ",count);
//     if(count==5){
//         clearInterval(id);
//     }

// },1000)


// Promise 
// console.log("Order placed");
// let swiggy=new Promise((resolve,reject)=>{
//     let order=true;
//     setTimeout(()=>{
//     if(order){
//         resolve("Order accepted")
//     }else{
//         reject("Order rejected")
//     }
//     },8000)
// }
// )
//handling promise object
// swiggy.then((value)=>{
//     console.log(value);
// })
// swiggy.catch((rs)=>{
//     console.log(rs);
// })
// console.log("Orders taken");

console.log("i am waiting for bus");
let transport=new Promise((resolve,reject)=>{
    let isarrived=true;
    setTimeout(()=>{
        if(isarrived){
            resolve("bus has arrived")
        }else{
            reject("bus has not arrived")
        }
    },5000);
})

transport.then((v)=>{
    console.log(v);
})
transport.catch((r)=>{
    console.log(r);
})
console.log("nice");










