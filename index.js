// const fs =require('fs');
// const path=require('path');
// const dirPath=path.josn(_dirname);

// console.log(dirPath);

const http=require('http');
//const { default: test } = require('node:test');
// function dataControl(req,resp){
//     resp.write('<h1>hello, this is rishi rathore.<h1>')
// resp.end();
// }



http.createServer((req,resp)=>{
resp.write('<h1>hello this is rishi rathore<h1>')
resp.end();
}).listen(5000);

