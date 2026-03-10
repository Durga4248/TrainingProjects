class Point{
    

    constructor(private _x?:number,private _y?:number){
         
    }
    get X(){
        return this._x;
    }

    set X(num){
          if(num<0){
              throw new Error ('value is not valid');
          }

          this._x=num;
    }
}

let point=new Point(1,2);

let x=point.X;
point.X=10;

console.log(x);
//console.log(y);