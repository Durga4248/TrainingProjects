
const { MongoClient, ObjectId } = require('mongodb');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');

const client = new MongoClient("mongodb+srv://dkaveti:LW8iH928Iw2QlUUG@cluster0.xmbtl.mongodb.net/database1?retryWrites=true&w=majority");

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

var collection;

/* app.get("/", async (req, res) => {
    try {
        let data = await collection.aggregate([
            {
                "$search": {
                    "autocomplete": {
                        "query": `${req.query.term}`,
                        "path": "Name",
                        "fuzzy": {
                            "maxEdits": 2,

                        }
                    }
                }
            }
        ]).toArray();
        res.send(data);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
}) */

/* 
app.get('/movies/:label/:id', async (req, res) => {
    try {
         let data = await collection.findOne({ "_id": ObjectId(req.params.id) })
        console.log(data);
        if(data.Name=="Bachelor"){
        res.sendFile(__dirname + '/bachelor.html')
        }else if(data.Name=="Akhanda"){
            res.sendFile(__dirname + '/Akhanda.html')
        }else if(data.Name=="Khiladi"){
            res.sendFile(__dirname + '/Khiladi.html')
        }else if(data.Name=="rrr"){
            res.sendFile(__dirname + '/rrr.html')
        }else if(data.Name=="Hridayam"){
            res.sendFile(__dirname + '/Hridayam.html')
        }else if(data.Name=="Bheemla Nayak"){
            res.sendFile(__dirname + '/bheemla.html')
        }else{
            res.sendFile(__dirname + '/Radhe.html')
        }
    
     } catch (error) {
        res.status(500).send({ message: error.message });
    }
}) */

app.get('/index.html', (req, res) => {
    res.sendFile(__dirname + '/index.html')
})

 app.post('/index.html',(req,res)=>{
    try{
          const movie=req.body.movie
          const hero=req.body.hero

          const moviedetails=collection.find({Name:movie});

          console.log(moviedetails)
    }catch(error){
        res.status(400).send(error);
    }
}) 

app.listen("8000", async () => {
    try {
        await client.connect();
        collection = client.db("database1").collection("movies");
        console.log("server listening and connected to database");
    } catch (e) {
        console.error(e);
    }
})