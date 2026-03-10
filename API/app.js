var express = require('express');
var app = express();
var bodyParser = require('body-parser');
var path = require('path');
var mongoose = require('mongoose');
var userSchema = require('./model/userSchema');
var alert = require('alert');
var mssql = require('mssql');
var sqlServer = require('./mssql/sql');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));



app.get("/", (req, res) => {
    res.sendFile(__dirname + '/index.html');
})


/* app.post('/', (req, res) => {
    try {
        let name = req.body.name;
        let city = req.body.city;
        let age = req.body.age;
        let phone = req.body.phone;
        let password = req.body.password;


        let request = new sqlServer.Request;

        request.input('Name', name);
        request.input('City', city);
        request.input('Age', age);
        request.input('Phone', phone);
        request.input('Password', password);

        request.execute('InsertStudents').then(() => {
            res.send("hello...")
        }).catch(function (err) {
            console.log(err);
        })
    } catch (error) {
        res.status(402).send(error);
    }
});



app.post('/api/validate', (req, res) => {
    let name = req.body.name

    var request = new sqlServer.Request;

    request.input('Name', name);
    request.execute('students_d').then((data) => {
        res.send(data);
    }).catch((err) => {
        console.log(err);
    })
}) */
app.post('/', (req, res) => {
    res.send("hello...")
})

app.post('/api', (req, res) => {
    // let name=req.body.name;

    let phone = req.body.Phone;
    let request = new sqlServer.Request;
    console.log(phone);
    request.input('phone', phone);
    request.execute('students_d').then((data) => {
        console.log(data);
        console.log(data.rowsAffected[0]);
       res.send(data);
        /* if (data.rowsAffected[0] == 0) { res.status(401).send({ message: "no ...." }) } else {
            res.status(200).send("ok...")
        } */
    }).catch((err) => {
        res.send(err);
    })

})

app.listen(4000, (req, res) => {
    console.log("listening to port number 4000..");
})