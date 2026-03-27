//challenge 1
let teaflavours = ["green tea", "black tea", "oolong tea"];
let firsttea = teaflavours[0];
console.log(firsttea);

//challenge 2
let cities = ["New York", "London", "Tokyo", "Sydney"];
const favoritecity = cities[2];
console.log(favoritecity);

//challenge 3
let teatypes = ["hebal tea", "white tea", "masala tea"];
teatypes[1] = "jasmine tea";
console.log(teatypes);

// challenge 4
let cities2 = ["Paris", "Rome", "Berlin", "Madrid"];
cities2.push("Lisbon");
console.log(cities2);

//challenge 5
let numbers = [1, 2, 3, 4, 5];
numbers.pop();
console.log(numbers);

//challenge 6 softcopying an array  
let fruits = ["apple", "banana", "orange", "grape"];
let fruitscopy = fruits;

// challenge 7 hardcopy an array
let fruitscopy2 = [...fruits];

// challenge 8 merging two arrays
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
let mergedarray = [...array1, ...array2];
console.log(mergedarray);

// challenge 9 finding the length of an array
let colors = ["red", "green", "blue", "yellow"];
let lengthofcolors = colors.length;
console.log(lengthofcolors);

// challenge 10 finding an element in an array
let animals = ["cat", "dog", "elephant", "lion"];
let element = animals.includes("elephant") ? "elephant is in the array" : "elephant is not in the array";
console.log(element);