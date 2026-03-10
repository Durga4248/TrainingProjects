const Student=[
    {
        name:"durga",
        age:21,
        city:"Guntur",
        college:"Jntuk",
        
    },
    {
        name:"krishnaveni",
        age:23,
        city:"Vinakonda",
        college:"Vikas junior college",
        
    },
    {
        name:"Dhana",
        age:21,
        city:"Macharla",
        college:"vignan college",
        
    }
]



   //for loop
/* for(var i=0;i<Student.length;i++){
    console.log(Student[i].name);
    console.log(Student[i].age);
    console.log(Student[i].city);
    
}  */

    //for-each loop
/* Student.forEach(function(element) {
  console.log(element.name);
}); */


    // for in loop
/* for(const val in Student){
    for(const key in Student[val]){
    console.log(Student[val][key]);
    }
    console.log(" ")
} */