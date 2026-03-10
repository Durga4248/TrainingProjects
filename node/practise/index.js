
/* const http=require('http');
const fs=require('fs');

const server=http.createServer((req,res)=>{
    if(req.url=="/"){
    res.end("responding to your request from server side");
    }
    else if(req.url=="/about"){
        res.end("showing results about us");   
    }else if(req.url=="/contact"){
        res.end("showing results contact us");
    }else if(req.url=="/userApi"){
        fs.readFile('userdata.json',"utf-8",(err,data)=>{
            console.log(data);
            const objdata=JSON.parse(data);
            console.log(objdata[2].city);
            res.end(objdata[2].city);
        });
      }
    else{
        res.writeHead(404,{"content-type":"text/html"});
        res.end("404 error page-page doesn't exist");
    }
});

server.listen(8000,()=>{
console.log("listening to port number 8000");
});  */

/* const object={
    name:"durga",
    age:21,
    class:"10th"
}
console.log(object);

const jsonObject=JSON.stringify(object);
console.log(jsonObject);

const obj=JSON.parse(jsonObject);
console.log(obj);

 */

/* const EventEmitter=require("events");
const event=new EventEmitter();

 event.on("checkpage",(sc,msg)=>{
    console.log(`status code is ${sc} and the page is ${msg}`);
});

event.emit("checkpage",200,"ok"); */



  const valid = () => {
    let age = 21;
    console.log(`age is ${age}`);
    return new Promise((resolve, reject) => {
        
        if (age>=18) {
            resolve("Valid for vote")
        } else {
            reject("Invalid for vote")
        }
        
    })

};

const valid1 = () => {
    valid()
        .then(result => {
            console.log(result)
        })
        .catch(error => {
            console.log(error);
        })
}

const add=(a,b)=>{
   // c=a+b;
    console.log(a+b);
}

//add(4,6);

async function Student() {
    console.log("Login")
    console.log("name is durga")
    await valid1()
     add(6,5);
    console.log("logout")
}

Student();

