const express=require('express')
const fs=require('fs')
const app=express()
const bodyParser=require('body-parser')
const port=5000
const PostRoutes=require('./routes/post')


/*
 const year=(year)=>{

  if(year % 4 == 0 && year % 100 != 0 || year % 400 == 0)
  {
      console.log(`Leap year - No.of seconds : ${366*24*60*60}`);
  }
  else{
      console.log(`Non Leap year - No.of seconds: ${365*24*60*60}`);
  }
}

year(2020);
year(2015);


 */

/* 
//question-2

 var user = { 
     first_name: "Ashok",
     last_name: "Kumar", 
     age: "30", 
     department: "Software"
     }
//printing properties
for(key in user){
    console.log(`${key} : ${user[key]}`);
}

//deleting 3rd property
delete user.age
console.log("3rd property is deleted")

//length of the object
console.log(`length of object is: ${Object.keys(user).length}`) 
 */




//question-3
  
  app.listen(port,()=>{
      console.log(`listening to port number: ${port}`);
  })


/* 
  // question-4

 // fs.writeFile('file.txt','text file extra',()=>{
   // console.log("file created");
//})  

try{
   fs.readFile('file.txt','utf-8',(err,data)=>{
       console.log(data);
   })
}catch(error){
   console.log("error found-file doesn't exist");
} 
 */



// question-5
app.use(bodyParser.json())
app.use('/user',(req,res)=>{
    fs.readFile('bms.html',(err,data)=>{
        
    })
})


