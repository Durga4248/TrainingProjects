const fs=require('fs');
/* const data=fs.readFileSync('Text.txt');
const d=data.toString();
console.log(d); */

//fs.unlinkSync('TextFile.txt');

fs.writeFile('read.txt','hello launchpad batch-5',function(err,data){
    if(err){
        console.log(err);
    }
    console.log(data);
})