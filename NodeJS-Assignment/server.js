var express = require('express');
var app = express();
const port=5000;

app.get('/', function (req, res) {
   
    var sql = require("mssql");

    // config for your database
    var config = {
        user: 'Batch5',
        password: 'Batch5',
        server: 'localhost', 
        database: 'BATCH5_SQLTRAINING' 
    };

    // connect to your database
    sql.connect(config, function (err) {
    
        if (err) console.log(err);

        // create Request object
        var request = new sql.Request();
           
        // query to the database and get the records
        request.query('select * from student', function (err, recordset) {
            
            if (err) console.log(err)

            // send records as a response
            res.send(recordset);
            
        });
    });
});

 app.listen(port, function () {
    console.log('Server is running..');
});
