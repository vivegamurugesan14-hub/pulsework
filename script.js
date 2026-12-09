/*let a="123"
var b= 456
console.log(a)
console.log(b)
var b="4566"
console.log(b)
console.log(a)
b=890
console.log(b)
console.log(a)
let s=10
let t=20
// normal function
function sum(s,t){
    var g=10
    console.log(g)
    
    return s+t;
}
 var g=0
 console.log(g)
console.log(sum(s,t))
  

// anonyms function
let s=10
let t=20
let sum =function(s,t){
    console.log(s+t)
}
sum(s,t)



// arrow function
 




// array
let a=[1,2,3]
console.log(a)

// promisess
setTimeout(()=>{
    console.log("delayed time")
},2000)
console.log("waiting")
console.log("end")

const promise = new Promise((resolve, reject)=>{
//asyncronous operation
let op=true
if(op){
    resolve("operation success")
}
else{
    reject("operation failed")
}
}
)
console.log(promise)
// for the true case that the resolve is this
promise.then((result)=>{
    console.log("checking the result of resolve case")
}
).catch((result)=>{
    console.log("checking the result of reject case")
})
.finally(()=>{
    console.log("no orders")
})

async function getDatas(){
    return "helloworld"
}
getDatas().then((res)=>{
    console.log(res)
})


   function getDatas(){
         setTimeout(()=>{
            console.log("delayed time")
         },2000)
    }
 
 async function display(){
    console.log("start")
    let name = await getDatas()
    console.log("end")
 }
 display()
 

function getDatas(){
    return new Promise((resolve)=>{
         setTimeout(()=>{
            console.log("delayed time")
         },2000)
         })
    }
async function display(){
    console.log("start")
    let name = await getDatas()
    console.log(name)
    console.log("end")
 }
 display()



function getDatas(){
    return new Promise((resolve)=>{
         setTimeout(()=>{
            console.log("delayed time")
            resolve()
         },2000)
         })
    }
async function display(){
    console.log("start")
    let name = await getDatas()
    console.log(name)
    console.log("end")
 }
 display()
// start
//delayed time
//undefined
//end


function getDatas(){
    return new Promise((resolve)=>{
         setTimeout(()=>{
            console.log("delayed time")
            resolve("refvghdvhj")
         },2000)
         })
    }
async function display(){
    console.log("start")
    let name = await getDatas()
    console.log(name)
    console.log("end")
 }
 display()
// start
//delayed time
//refvghdvhj
//end*/
