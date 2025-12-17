require('dotenv').config()
const express = require('express')
// import express from "express" (modulejs) and above type is commonjs
const app = express()
const port = 4000
// we are making get request on server
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/Home',(req,res)=>{
    res.send('<h1>currently at home page</h1>')
})
// we are listening on port 3000 the response of get request 
// if response is coming then print app listening on port 3000
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
