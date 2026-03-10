/* const http = require('http');

const requestListener = function (req, res) {
  res.writeHead(200);
  res.end('Hello-your api is created!');
}

const server = http.createServer(requestListener);
server.listen(8080,(req,res)=>{
   console.log("server listening...")
}); */

const express=require('express');
const app=express();
const port=8080;
const bodyParser=require('body-parser');
const postroutes=require('./routes/post')

app.use(bodyParser.json())

app.get('/',postroutes);
app.post('/post',postroutes);


app.listen(port,(req,res)=>{
    console.log("listening to server")
})
