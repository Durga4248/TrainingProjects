var fs = require('fs');
 


try{
    var data = fs.readFileSync('sample.html');
    console.log("sample.html file contains " + data);
    var file=fs.readFileSync('sample2.html');//file not found
    
} catch (err){
    console.log("error occured");
}
 
console.log("Continuing with other statements..");

