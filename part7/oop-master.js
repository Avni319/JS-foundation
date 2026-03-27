let car ={
    make: "Toyota",
    model: "Camry",
    year: 2020,

    start:function(){
        return "${this.make} ${this.model} is starting.";
    },
};
console.log(car);
console.log(car.start());


// class
class Vehicle{
    constructor(make,model,year){
        this.make=make;
        this.model=model;
        this.year=year;
    }
    start(){
        return `${this.make} ${this.model} is starting.`;
    }
}

class Car extends Vehicle{
    drive(){
        return `${this.make} ${this.model} is driving.`;
    }
        }
let mycar=new Car("Toyota","Camry",2020);
console.log(mycar);
console.log(mycar.start());
console.log(mycar.drive());

// encapsulation
class BankAccount{
    #balance = 0;
    depost(amount){
        this.#balance += amount;
        return this.#balance;
    }
    get balance(){
        return this.#balance;
    }

}
let account = new BankAccount();
console.log(account.depost(100));
console.log(account.balance);

// abstraction
class coffeeMachine{
    start(){
        return "Starting the coffee machine";
    }
    brew(){
        return "Brewing coffee";
    }
    pressButton(){
        return this.start() + " " + this.brew();
    }
}
let myMachine = new coffeeMachine();
console.log(myMachine.start());
console.log(myMachine.brew());
console.log(myMachine.pressButton());

// polymorphism
class Bird{
    fly(){
        return "The bird is flying.";
    }
}
class Sparrow extends Bird{
    fly(){
        return "The sparrow is flying.";
    }

}
class Eagle extends Bird{
    fly(){
        return "The eagle is soaring.";
    }
}
let bird = new Bird();
let sparrow = new Sparrow();
let eagle = new Eagle();

console.log(bird.fly());
console.log(sparrow.fly());
console.log(eagle.fly());

// static methods and properties
class calculator{
    static add(x,y){
        return x+y;
    }
    static subtract(x,y){
        return x-y;
    }}
console.log(calculator.add(5,3));
console.log(calculator.subtract(5,3));

// getters and setters
class Employee{
    constructor(name,salary){
        this.name=name;
        this._salary=salary;
    }
    get salary(){
        return this._salary;
    }
    set salary(newSalary){
        if(newSalary > 0){
            this._salary = newSalary;
        } else {
            console.log("Salary must be positive.");
        }
}}
let emp = new Employee("Alice",-50000);
console.log(emp.name);
console.log(emp.salary);