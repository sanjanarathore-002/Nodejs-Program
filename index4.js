const express=require('express');
const path=require('path');

const app=express();
const publicPath=path.join(__dirname,'public');

//ejs set kar hai

app.set('view engine','ejs');

app.get('',(_,resp)=>{
    resp.sendFile(`${publicPath}/index.html`)
})


app.get('/profiles',(_,resp)=>{
    const user = {
        name:'rishi rahtore',
        email:'rishirathore223@gamil.com',
        city:'dasanawal',
        skils:['php','js','html','css','java','python']
    }
    resp.render('profiles',{user});
})

app.get('/login',(_,resp)=>{
    resp.render('login')
})

app.get('/about',(_,resp)=>{
    resp.sendFile(`${publicPath}/about.html`)
})


app.get('/home',(_,resp)=>{
    resp.sendFile(`${publicPath}/home.html`)
})


app.get('*',(_,resp)=>{
    resp.sendFile(`${publicPath}/pagenotF.html`)
})

app.listen(5000)