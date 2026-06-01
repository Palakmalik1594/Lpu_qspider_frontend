// let details={
//     sname:"malik",
//     fname:"palak",
//     pincode:124514,
//     salary:undefined,
//     Contact:37298123743,
//     Empid:"dehjhej",
//     company:"google",
//     location:"Banglore",
//     "@coll-ege":"lpU",
//     "1age":"23",
//     Hobbies:["sleep","walk"],
//     address:{
//         city:"rohtak"
//     }



// }
// details.ismarried=false; //adding new property
// delete details.Hobbies  //deleting
// details.salary=null  //updating


// //now for accessting keys

// // console.log(Object.keys(details));
// // console.log(Object.values(details));





// // console.log(details);
// // console.log(details.salary);
// // console.log(details.location);
// // console.log(details["@coll-ege"])
// // console.log(details["1age"]);
// // // console.log(details.Hobbies[1]);
// // console.log(details.address.city);
// // console.log(Object.entries(details));


// // let training={
// //     course:"btech",
// //     year:"final year",
// //     details:{
// //         Tech:["Java","sql","react"],
// //         duration:6,
// //         Timings: "9-5",
// //         Salarydetails:{
// //             Salary:0,
// //             holiday:false,
// //             mentalhealth:undefined
// //         }

// //     }
// // }

// // console.log(training.course);



// let emp={
//     name:"palak",
//     company:"tcs",
//     salary:"7lpa",
//     state:"Haryana",
//     mood:function(){
//         console.log("Serious mode");
        
//     }
// }
// console.log(emp.mood());
// emp.mood();
// Object.freeze(emp);
// emp.company="accenture";
// console.log(emp);
// delete emp.salary;
// emp.salary="8lpa";


// Object.seal(emp);
// emp.company="accenture";
// console.log(emp);
// delete emp.salary;
// emp.salary="8lpa";


// Destructuring in array
// let fruits=["Mango","Apple","Guava","Orange"]
// let[a,b,c,d]=fruits
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);

// nested destructuring
// let details=["Headphone","Laptop",[345,445,344],"Phone"]
// let[a,b,[f,s,t,n],e]=details
// console.log(f);


//Object destructuring
// let pro={
//     item:"Watch",
//     price:3434,
//     details:{
//         locationn:"Hyderabad",
//         warranty:2
//     },
//     brand:"fasttrack",
//     material:"steel"
// }
// let{item,price,details:{locationn,warranty},brand,material}=pro;
// console.log(warranty);


// using rest parameters
// function flip(p1,p2,...cart){
//     console.log(p1);
//     console.log(cart);
//     console.log(p2);
// }
// flip("shirt","shoe","mobile","laptop")


// spread operators
// let d={
//     college:"lpu",
//     train:"capge",
//     duration:"1 month 15 days"
// }

// let co={...d}
// console.log(co);

// let rn=[12,34,56,23]
// let ca=[101,102,...rn,105]
// console.log(ca);


// alert("Good morning everyone..")

// let res=confirm("Are u sure u want to delete file?")
// if(res){
//     console.log("file deleted");
    
// }else{
//     console.log("File cannot be deleted");
    
// }

// Prompt
// let ui=prompt("enter age")
// if(ui>=18){
//     console.log("u can vote");
    
// }else{
//     console.log("cannot vote");
    
// }















