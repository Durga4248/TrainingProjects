
var express = require('express')
var app = express()
var bodyParser = require('body-parser')
var mongoose = require('mongoose')
var path = require('path')
var ModelSchema = require('./model/post')
var movies = require('./model/movies')
const { MongoClient, ObjectId } = require('mongodb');
var ejs=require('ejs');
var multer=require('multer');


const cors = require('cors');

const client = new MongoClient("mongodb+srv://dkaveti:LW8iH928Iw2QlUUG@cluster0.xmbtl.mongodb.net/database1?retryWrites=true&w=majority");


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.set('view engine','ejs');

var collection;
var collection2;

const db = require('./mongodb/file1').MongoURI
mongoose.connect(db, { useNewUrlParser: true }).then(() => console.log("MongoDB connected to server")).catch((err) => console.log(err));

const static_path = path.join(__dirname)
app.use(express.static(static_path + "/bms"))
app.use(express.static(static_path + "/UploadedImages"))

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/AllPages/page1.html");
});


app.get('/Register.html', (req, res) => {
    res.sendFile(__dirname + '/AllPages/Register.html')
})

app.post('/Register.html', async (req, res) => {
    try {
        const password = req.body.psw;
        const repeat_password = req.body.pswRepeat;
        //const phone=req.body.phone;

        if (password == repeat_password) {
            const registerUser = new ModelSchema({
                Email: req.body.email,
                Password: req.body.psw,
                Phone: req.body.phone,

            })
            const registered = await registerUser.save();
            res.sendFile(__dirname + '/AllPages/index.html')
        } else {
            res.send("Passwords are not matching")
        }
    } catch (error) {
        res.status(400).send(error);
    }
})

app.get('/login.html', (req, res) => {
    res.sendFile(__dirname + '/AllPages/login.html')
})

app.post('/login.html', async (req, res) => {
    try {
        const Email = req.body.email;
        const Password = req.body.psw;
        //console.log(`${Email} and password is ${Password}` )
        const userEmail = await ModelSchema.findOne({ Email: Email });
        /* res.send(userEmail.Password);
        console.log(userEmail); */
        if (userEmail.Password == Password) {
            res.status(201).sendFile(__dirname + '/AllPages/index.html')
        } else {
            res.send("Invalid Login Credentials")
        }

    } catch (error) {
        res.status(400).send("Invali Login Credentials");
    }
})




app.get('/index.html', async (req, res) => {
    res.sendFile(__dirname + '/AllPages/index.html')
})


app.get('/movie.html', (req, res) => {
    res.sendFile(__dirname + '/AllPages/movie.html')
})

app.get('/Tickets.html', (req, res) => {
    res.sendFile(__dirname + '/AllPages/Tickets.html')
})

app.post('/Tickets.html', async (req, res) => {
    try {
        const email = req.body.email;
        /* const phone=req.body.city; */
        await ModelSchema.findOneAndUpdate(
            { Email: email },
            {
                $addToSet:
                {
                    Booked_Movies: {
                        Movie_Name: req.body.movie,
                        No_Tickets: req.body.seats,
                        City: req.body.city,
                        Theatre: req.body.theatre
                    }
                }
            });

    } catch (err) {
        res.status(400).send("something went wrong");
    }
})

app.get('/autocomplete/', async (req, res) => {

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
})

app.get('/movies/:label/:id',async(req,res)=>{
    try{
        let image= await collection.findOne({ "_id": ObjectId(req.params.id) })

        
            res.render('movie', { image: image });
            
        }catch(error){
        res.status(500).send({message:error.message});
    }
})



app.listen(5000, async() => {
    try {
        await client.connect();
        collection = client.db("database1").collection("imagemodels");
       
        console.log("server listening and connected to database");
    } catch (e) {
        console.error(e);
    }
})

