var express=require('express')
var app=express()
var bodyParser=require('body-parser')
var mongoose=require('mongoose')
var routes=require('./Routes/crud')

var db=require('./database').MongoURI
mongoose.connect(db,{useNewUrlParser:true}).then(()=>console.log('database connected')).catch((err)=>console.log("unable to connect to database"+err));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}))
app.use('/',routes)

app.listen(4200,(req,res)=>{
   console.log('listening..');
})