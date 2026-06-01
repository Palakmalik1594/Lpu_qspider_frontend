"use strict";
// let rollno=36
// let branch="cse"
// Annotation(:)
// let price:number=399;
// price=7889;
// console.log(price);
let isstudent;
isstudent = true;
console.log(isstudent);
let address;
address = undefined;
console.log(address);
let salary;
salary = null;
console.log(salary);
let ID;
ID = 788n;
console.log(ID);
let user1;
user1 = Symbol("Ram");
console.log(user1);
let num1;
num1 = 30n;
let nu2;
nu2 = 40n;
console.log(num1 + nu2);
let roll = [101, 102];
console.log(roll);
let branches = ["CSE", "ECE"];
console.log(branches);
let mixed = ["palak", 23, "prisha", true];
console.log(mixed);
let detail_object = {
    name: "Pooja",
    age: 20,
    address: {
        city: "Nagpur"
    }
};
console.log(detail_object);
function late(student1, rollnos) {
    console.log(student1);
    console.log(rollnos);
}
late("abc", 34);
function smile() {
    return "Good Morning";
}
let s = smile();
console.log(s);
let canteen;
canteen = 12;
console.log(canteen);
canteen = "hi";
console.log(canteen);
canteen = null;
console.log(canteen);
canteen = undefined;
console.log(canteen);
//tuple-fixed order
let detailss = ["k", 20, true];
console.log(detailss);
let ps;
ps = "smile";
console.log(ps);
function Himani() {
    console.log("hi");
    // return "hello";
}
console.log(Himani());
let message;
message = "Hello Good Morning";
message = 34;
if (typeof message === "string") {
    console.log(message.toUpperCase());
}
else {
    console.log(message);
}
// function parameters
function lunchbreak(time, day) {
    console.log("Lunch Time: ", time);
    console.log("Today is: ", day);
}
lunchbreak(1);
function fun(mood = "smile") {
    console.log(mood);
}
fun("angry");
let a = (college, building, iscollegegood) => {
    console.log("Name of college: ", college);
    console.log("Building number ", building);
    console.log("Is the cllg good?? ", iscollegegood);
    return "duck out";
};
a("SKY", 3, true);
// function chitchat(...rest:string[]){
//     console.log(rest);
// }
// chitchat("hi","hello","byee");
// function chitchat(...rest:number[]){
//     console.log(rest);
// }
// chitchat(10,20,30);
function chitChat(...rest) {
    console.log(rest);
}
chitChat("Hi", "hello", "how are you", 1, 2, 3);
let s1 = {
    name: "Poonam",
    age: 20,
    id: 101
};
let s2 = {
    name: "Pooja",
    age: 20,
    id: 102
};
console.log(s2.name);
// s2.age=34;
console.log(s2.age);
let count;
count = 49;
count = "simran";
count = null;
count = false;
function f5(rating) {
    if (typeof rating === "string") {
        console.log(rating.toUpperCase());
    }
    else {
        console.log(rating);
    }
}
// f5("excellent")
f5(67);
