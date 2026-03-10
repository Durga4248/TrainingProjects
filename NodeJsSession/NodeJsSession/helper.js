exports.sum = (a, b) =>   a + b;

exports.sub = (a, b) =>   a - b;

var object1={
   
    value : 10,
    func1:()=>{
       console.log(this.value," is the value of variable the value of x")
    },    
    func2: function(){
        console.log(this.value," is the value of variable ")
    }  
 }

exports.object1=object1;
