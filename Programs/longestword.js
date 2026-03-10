function longestWord(str) {
    //let str = document.getElementById('str').value;
    let arr = str.split(' ');
    let LWords;
    for (var i = 0; i < arr.length; i++) {
        for (var j = i + 1; j < arr.length; j++) {

            if (arr[i].length < arr[j].length) {
                temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            } else if (arr[i].length == arr[j].length) {
                LWords = arr[i] + "," + arr[j];
            }
        }
    }
    let array = arr[0];
    console.log(array);
     if (!LWords) {
        return array;
    } else {
        return LWords;
    } 
    //return array;
}

longestWord('india is woman');