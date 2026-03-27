// challenge 1
function Person(name,age){
    this.name=name;
    this.age=age;
}
function Car(make,model){
    this.make=make;
    this.model=model;
}
let mycar=new Car("Toyota","Camry");
let person1=new Person("Alice",30);
let person2=new Person("Bob",25);
console.log(mycar);
console.log(person1);
console.log(person2);

// challenge 2

function Person(name,age){
    this.name=name;
    this.age=age;
}
Person.prototype.greet=function(){
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
}
let person5=new Person("Alice",30);
let person6=new Person("Bob",25);
person5.greet();
person6.greet();
