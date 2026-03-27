// challenge 1
function Person(name,age){
    this.name=name;
    this.age=age;

    this.greet = function(){
        return `Hello my name is ${this.name}`;
    }
    
}
let person1=new Person("Alice",30);
let person2=new Person("Bob",25);
console.log(person1);
console.log(person2);

// challenge 2
class Vehicle {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }

  getDetails() {
    return `Make: ${this.make}, Model: ${this.model}`;
  }

  move(){
    return "The vehicle is moving";
  }

  static isVehicle(obj) {
    if (obj instanceof Vehicle) {
      return true;
    } else {
      return false;
    }
  }
}

class Car extends Vehicle {
    startEngine() {
        return `Engine started`;
    }
    move() {
        return `The car is driving`;
    }
}

// challenge 3
// Task 1
class BankAccount {
  constructor(balance = 0) {
    this._balance = balance;
  }
}

// Task 2
class Shape {
    area() {
        return 0;
    }
}

class Circle extends Shape {
    area(radius) {
        return Math.PI * radius * radius;
    }
}

class Rectangle extends Shape {
    area(length, width) {
        return length * width;
    }
}

