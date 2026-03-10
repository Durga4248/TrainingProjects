

/* function test1(num){
   setTimeout(()=>{
       console.log(num)
   },num*1000)
};

function test2(){
   for(var i=0;i<5;i++){
       test1(i)
   }
};

test2();  */
/* function test1() {
    console.log("start");

    function test2(index) {
        setTimeout(function () { console.log(index); },index*1000);
    };

    for (var i = 1; i <= 5; i++) {

        //   function test2(index) {
        //     setTimeout(function() 
        //     { console.log(index); }, index * 1000);
        // }; 
        test2(i);
    }
    console.log("end");
};

test1()  */
/* function outer() {
    let value=20;
    function x(num) {
        function y() {
            console.log(a, num,value)
        };
        let a = 10;
        return y;

    }
   return x;
} 


console.log(outer());

var z = outer()("hello");
z();*/



//counter functions

/* function Counter(){
    var count=0;

    this.incrementCount=function(){
        count++;
        console.log(count);
    }

    this.decrementCount=function(){
        count--;
        console.log(count);
    }
};

var counter1=new Counter();

counter1.incrementCount();
counter1.incrementCount();
counter1.decrementCount();
counter1.decrementCount(); */


function x(){
    var a=0; b=20;

    return function y(){
        console.log(a)
    }

}

var z=x();

z();