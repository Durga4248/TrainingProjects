const year=(year)=>{
  if(year % 4 == 0 && year % 100 != 0 || year % 400 == 0){
      console.log(`Leap year - No.of seconds : ${366*24*60*60}`);
  }else{
      console.log(`Non Leap year - No.of seconds: ${365*24*60*60}`);
  }
}

year(2020);
year(2015);