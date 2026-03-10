function ArrayNumbers(arr_num) {
   //console.log(arr_num[0]);
   let len = arr_num.length;
   let temp;
   for (let i = 0; i < len; i++) {
      for (let j = i + 1; j < len; j++) {
         if (arr_num[i] > arr_num[j]) {
            temp = arr_num[i]
            arr_num[i] = arr_num[j]
            arr_num[j] = temp
         }
         
      }
   }
   console.log("Second lowest number is :" +arr_num[1]);
   console.log("second greatest number is :" +arr_num[len-2]);
}

ArrayNumbers([4,2,0,13,23,12,6]);