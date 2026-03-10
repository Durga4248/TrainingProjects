function LargerThanNumber(num){
    let array=[10,23,15,35,2,0,81,32];
    //console.log(array);
     let len=array.length;
     console.log(len);
  let arr=[];
     for(let i=0;i<len;i++){
        if(array[i]>num){
            arr.push(array[i]);
           //console.log(array[i]);
        }
     };
     console.log(arr);
}

LargerThanNumber(12);