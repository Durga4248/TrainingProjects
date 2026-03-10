var crypto=require('crypto');

//function code taken from http://blog.tompawlak.org/how-to-generate-random-values-nodejs-javascript
function randomValueHex (len) {
    return crypto.randomBytes(Math.ceil(len/2))
        .toString('hex') // convert to hexadecimal format
        .slice(0,len).toUpperCase();   // return required number of characters
}

/* var string = randomValueHex(4)+"-"+randomValueHex(4)+"-"+randomValueHex(4); */
var string=randomValueHex(10);
console.log(string);