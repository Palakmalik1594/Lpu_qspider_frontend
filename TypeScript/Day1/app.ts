// let rollno=36
// let branch="cse"

// Annotation(:)
// let price:number=399;
// price=7889;
// console.log(price);

let isstudent:boolean;
isstudent=true;
console.log(isstudent);

let address:undefined
address=undefined
console.log(address);

let salary:null;
salary=null
console.log(salary);

let ID:bigint;
ID=788n;
console.log(ID);

let user1:Symbol
user1=Symbol("Ram")
console.log(user1);

let num1:bigint;
num1=30n;
let nu2:bigint;
nu2=40n;
console.log(num1+nu2);

let roll:number[]=[101,102]
console.log(roll);

let branches:string[]=["CSE","ECE"]
console.log(branches);

let mixed:(number|string|boolean)[]=["palak",23,"prisha",true]
console.log(mixed);


let detail_object:{name:string,age:number,address:{city:string}}={
    name:"Pooja",
    age:20,
    address:{
        city:"Nagpur"
    }
}
console.log(detail_object);


function late(student1:string,rollnos:number){
    console.log(student1);
    console.log(rollnos);
    
    
}
late("abc",34)

function smile():string{
    return "Good Morning";
}
let s=smile()
console.log(s);

let canteen:any;
canteen=12;
console.log(canteen);
canteen="hi";
console.log(canteen);
canteen=null;
console.log(canteen);
canteen=undefined;
console.log(canteen);

//tuple-fixed order
let detailss:[name:string,age:number, isstudent:boolean]=["k",20,true]
console.log(detailss);

let ps:"angry" | "smile"
ps="smile"
console.log(ps);

function Himani():void{
    console.log("hi");
    // return "hello";
}
console.log(Himani());


let message:unknown
message="Hello Good Morning";
message=34;

if(typeof message==="string"){
    console.log(message.toUpperCase());
}else{
    console.log(message);
    
}


// function parameters
function lunchbreak(time: number,day?:string){
    console.log("Lunch Time: ",time);
    console.log("Today is: ",day);
}
lunchbreak(1)

function fun(mood:string="smile"){
    console.log(mood);
    
}
fun("angry")


let a=(college:string, building:number,iscollegegood:boolean):string=>{
    console.log("Name of college: ",college);
    console.log("Building number ",building);
    console.log("Is the cllg good?? ",iscollegegood);
    return "duck out";  
}
a("SKY", 3, true)


// function chitchat(...rest:string[]){
//     console.log(rest);
    
// }
// chitchat("hi","hello","byee");

// function chitchat(...rest:number[]){
//     console.log(rest);
    
// }
// chitchat(10,20,30);

function chitChat(...rest:(string|number)[]){
    console.log(rest);
}
chitChat("Hi","hello","how are you",1,2,3)

interface user{
    name:string,
    age:number,
    id:number

}
let s1:user={
    name:"Poonam",
    age:20,
    id:101
}
let s2={
    name:"Pooja",
    age:20,
    id:102

}
console.log(s2.name);
// s2.age=34;
console.log(s2.age);


let count:number|string;
count=49;
count="simran";
count=null;
count=false;

function f5(rating:number|string){
    if(typeof rating ==="string"){
        console.log(rating.toUpperCase());
        
    }else{
        console.log(rating);
        
    }

}
// f5("excellent")
f5(67)
















