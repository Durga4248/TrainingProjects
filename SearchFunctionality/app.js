/* 
var express = require('express')
var app = express()
var bodyParser = require('body-parser')
var mongoose = require('mongoose')
var path = require('path')
var userRoutes=require('./Routes/users')
var fs = require('fs');
var imgModel=require('./model/post')

//var flash = require('express-flash');
//var session = require('express-session');
//var logger = require('morgan');
var multer = require('multer');
  
var storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploadedImages')
    },
    filename: (req, file, cb) => {
        cb(null, file.fieldname + '-'+Date.now());
    }
});
  
var upload = multer({ storage: storage });


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
//app.use(logger('dev'));
app.use(express.json());
 



const db = require('./database').MongoURI
mongoose.connect(db, { useNewUrlParser: true }).then(() => console.log("MongoDB connected to server")).catch((err) => console.log(err));

//app.use('/list', userRoutes);

app.get('/', (req, res) => {
    imgModel.find({}, (err, items) => {
        if (err) {
            console.log(err);
            res.status(500).send('An error occurred', err);
        }
        else {
            res.render('list', { items: items });
        }
    });
});

app.post('/', upload.single('image'), (req, res, next) => {
  
    var obj = {
        Name: req.body.name,
        Hero: req.body.hero,
        img: {
            data: fs.readFileSync(path.join(__dirname + '/UploadedImages/' + req.file.filename)),
            contentType: 'image/png'
        }
    }
    imgModel.create(obj, (err, item) => {
        if (err) {
            console.log(err);
        }
        else {
            // item.save();
            res.redirect('/');
        }
    });
});

app.listen(3000, function () {
    console.log('Node app is running on port 3000');
}); 
 */
const express=require('express');
const bodyparser=require('body-parser');
const fs=require('fs');
const app=express();
const path=require('path');
const imgModel=require('./model/post');
const { default: mongoose } = require('mongoose');
const multer=require('multer');

app.use(bodyparser.json());
app.use(bodyparser.urlencoded({extended:true}));
app.set('view engine','ejs')
const static_path = path.join(__dirname)
app.use(express.static(static_path + "/UploadedImages"))

const db=require('./database').MongoURI

mongoose.connect(db,{useNewUrlParser:true}).then(()=>console.log("mongodb connected")).catch((err)=>console.log("unable to connect mongodb"+err));

var storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'UploadedImages')
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now() + file.originalname)
    }
});

var upload=multer({storage:storage});

app.get('/',(req,res)=>{
    res.render('list');
})

app.post('/uploaded',upload.single('image'),async(req,res)=>{
      
    console.log(req.file);

    let image = new imgModel({
        Name: req.body.name,
        Hero: req.body.hero,
         img: req.file.filename,
      });
         /*  var img = fs.readFileSync(req.file.path);
          var encode_img=img.toString('base64');
          var object={
              Name:req.body.name,
              Hero:req.body.hero,
              img:{
              content_type:req.file.mimetype,
              image:new Buffer(encode_img,'base64')
              }
          }

          imgModel.create(object,function(err,result){
             if(err){
                 console.log(err);
                 res.send('unable to upload');
             }else{
                console.log(result.img.Buffer);
                console.log("uploaded successfully");
                res.contentType(object.content_type);
                res.send(object.image);
             }
          }) */
          try {
            blog = await image.save();
            res.send("saved successfully")
          } catch (error) {
            console.log(error);
          }
      
})

app.get('/:Name', async (request, response) => {
    let image = await imgModel.findOne({ Name: request.params.Name });
  
    if (image) {
      response.render('show', { image: image });
    } else {
      response.redirect('/');
    }
  });

app.listen(3000,function () {
    console.log("Server Started at PORT 3000");
})