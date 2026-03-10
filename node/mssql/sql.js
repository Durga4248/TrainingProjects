var mssql=require('mssql');

var configure={
    user:"Batch5",
    password:"Batch5",
    server:"GXWO2ATRAIN01",
    Database:"BATCH5_SQLTRAINING",
   trustServerCertificate:true
}

mssql.connect(configure,function(err,data){
    if(err) console.log(err);
    else console.log("mssql connected");
})

module.exports=mssql;