function factors(num){
  let i,array=[];
  for(i=1;i<=num;i++){
      if(num%i==0){
          array.push(i);
      }
  }
  console.log(array);
}

factors(21);