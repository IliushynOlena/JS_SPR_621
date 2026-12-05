class Car{
    constructor(model,year,color){
        this.model = model;
        this.year = year;
        this.color = color;
    }
    //getter/setter
    set Speed(value)
    {
        if(value > 0)
            this.speed = value;
        else
            this.speed = 0;
    }
    get Speed()
    {
        return this.speed;
    }

    setSpeed(value){
        if(value > 0)
            this.speed = value;
        else
            this.speed = 0;
    }
    getSpeed()
    {
        return this.speed;
    }

    print()
    {
        console.log(`Car : ${this.model}, ${this.year}, ${this.color}`);
    }
    paint(newColor)
    {
        this.color = newColor;
    }

}
//================ Extends -----------
class PoliceCar extends Car{
    constructor(model,year,color,volume){
        super(model,year,color);
        this.volume = volume;
    }
    beep()
    {
        console.log("Beep...beep....beep");
    }
    print()
    {
        super.print();
        console.log(`Sound volume : ${this.volume}`)
    }

}

// const car = new Car();

// car.model = "Nissan";
// car.year = 2018;
// car.color = "White";
const car = new Car( "Nissan",2018,"White");
car.setSpeed(150);
console.log(`Speed car : ${car.getSpeed()}`)
car.print();

car.setSpeed(500);
// set Speed(value = 444)
car.Speed = 444;//setter
car.speed = 111;
console.log(car.Speed)//getter

car.paint("Red");
car.print();

var police = new PoliceCar("Toyota",2022,"white",500);
police.paint("Pink");
police.beep();
police.print()

 