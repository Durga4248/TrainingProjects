function detect_data_type(value) {
  /* var dtypes = [Function, RegExp, Number, String, Boolean, Object], x, len;

  if (typeof value === "object" || typeof value === "function") {
    for (x = 0, len = dtypes.length; x < len; x++) {
      if (value instanceof dtypes[x]) {
        return dtypes[x];
      }
    }

  } */
  let type = typeof value;

  return type;

}

class Car {
  constructor(name, year) {
    this.name = name;
    this.year = year;
  }
}

let myCar1 = new Car('durga', 2020);



console.log(detect_data_type('w3resource'));
console.log(detect_data_type(false));
console.log(detect_data_type(myCar1));
console.log(detect_data_type({
  name: 'durga'
}));
console.log(detect_data_type(/^\w+([-+.\']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*/));