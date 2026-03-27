// challenge 1
function maketea(typeoftea){
    return `Making a cup of ${typeoftea}`;
}  
console.log(maketea("green tea")); 

// challenge 2
function ordertea(teatype){
    function confirmorder(){
        return `Order confirmed for chai`;
    }
    return confirmorder();
}
console.log(ordertea("chai"));

// challenge 3
const calculatetotal = (price, quantity) => {
    return price * quantity;
}
console.log(calculatetotal(5, 3));

// challenge 4
function maketea1(typeoftea){
    return `Making a cup of ${typeoftea}`;
}
function proccessorder(fn){
    return fn("masala tea");
}
proccessorder(maketea1);
console.log(proccessorder(maketea1));