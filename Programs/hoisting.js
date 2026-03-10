/* function x(){
   var a=7;
   a=20;
  return function y(num){
       console.log("hello"+a + num);
   };

   
 //  return y;
}
//console.log(x()); 
console.log(x()("pandu"));
/* let z=x();
console.log(z);
z(); */


/* function z(){
    let a=20;
    function y(){
        let b=900;
        function x(){
            console.log(a,b)
        };
        x();
    };
    y();
};

z(); */

function z() {
    for (var i = 1; i < 5; ++i) {
        console.log(i);
        setTimeout(() => {
            console.log(i)
        }, i * 1000);
    }
    console.log("hello world");
}

z();

/* function getName(){
    console.log("hello");

    setTimeout(() => {
        console.log("hii")
    }, 0000);

    console.log("heyy");
};

getName(); */