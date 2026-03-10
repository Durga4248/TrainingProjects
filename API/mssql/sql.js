var mssql=require('mssql');

var configure={
    user:'sa',
    password:'Galaxy@148',
    server:'GBLNB-PG02Q4VD\\MSSQLSERVER1',
    database:'practise',
    port:1433,
    options:{
        trustedConnection:true,
        trustServerCertificate: true
    }
};

mssql.connect(configure,(err,data)=>{
   if(err){
       console.log(err);
   }else{
       console.log('connected to mssql database..');
   }
})

module.exports=mssql;