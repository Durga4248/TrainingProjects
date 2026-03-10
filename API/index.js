var express = require('express');
var bodyParser = require('body-parser');
import fetch from 'node-fetch';

var app = express();



app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('details');
})

let user_Details = [];

app.post('/', (req, res) => {

    res.send("hello");
});


app.get('/save/user_details', (req, res) => {
    let data = req.query.userData;
    user_Details.push(data);
    console.log(data);
    res.send(user_Details);
});

app.get('/api/user_details', (req, res) => {
    let fetchData = fetch('http://localhost:3000/save/user_details');

    fetchData
        .then((res) => res.json())
        .then((data) => res.send(data))
        .catch((err) => res.send(err));
})




app.listen(3000, function () {
    console.log("App is running on port 3000");
});