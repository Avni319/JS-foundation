let computer={
    name:"Macbook Pro",
    price: 2000,
    color: "silver"
}
let lenovo={
    screen: "15 inch",
    __proto__: computer
}
let dell={};
console.log(lenovo,lenovo.__proto__);

let genericcar={
    wheels: 4,
    }
let bmw={
    color: "red",
}
Object.setPrototypeOf(bmw,genericcar);
console.log(bmw,Object.getPrototypeOf(bmw));