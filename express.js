const express=require('express');
const app=express();

//create home page
app.get('',(req,res)=>{
   // console.log("data sent by browser",req.query.name)//home r
   //res.send('welcome, '+req.query.name)

   res.send(`
    <h1>welcome, to home page</h1><a href="/about">Go to about paga</a>
    `)

})

app.get('/about',(req,res)=>{
    res.send(`
        <input type="text" placeholder="User name" value=" ${req.query.name}"/>
        <button>Click me</button>
        <a href="/"> Go to Home page</a>
        `)
})


app.get('/help',(req,res)=>{
    //res.send('welcome, this is help page') 
    res.send([
    {
        name :'sanjana',
        email:'sanjanarathore@555gmail.com'

    },
    {
        name :'Rishi',
        email:'rishirathore@555gmail.com'

    },
    {
        name :'namrata',
        email:'namratarathore@555gmail.com'

    }
    ] )
})

app.listen(4050);