//drowback hai ye 

// let a=10;
// let b=0

// console.log('start ext....')
// setTimeout(()=>{
//     b=20;
// },2000)


// console.log(a+b);


let a=30;
let b=0;
 
 let waitingData =new Promise((resolve,reject)=>{

    setTimeout (()=>{
        
        resolve(50)
     },2000)
    

 })

 waitingData.then((data)=>{
    b=data
    console.log(a+b)
 })

 