function PerfectNumber(num){
   let i,n=0,sum=0,array=[],p;
   for(i=1;i<=num;i++){
      if(num%i==0){
          array.push(i);
      }
    }
    let len=array.length;
    while(n<len-1){
       sum=sum+array[n];
       n++;
    }
    p=(sum+array[len-1])/2;
    console.log(sum);
    console.log(p);
    if(num==sum){
       if(num==p){
           console.log(num +': perfect number');
       }else{
        console.log(num +':not perfect number');
       }
    }else{
        console.log(num +':not perfect number');
    }
   console.log(array)
}
PerfectNumber(21);