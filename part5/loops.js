// challenge 1
let sum =0;
let i= 1;
while (i<=5){
    sum=sum+i;
    i++;
}
console.log(sum);

// challenge 2
let countdown =[];
let j=5;
while(j>0){
    countdown.push(j);
    j--;
}
console.log(countdown);

// challenge 3
let multiplesof2 =[];
let numbers=[2,4,6];
for(let k=0; k<numbers.length; k++){
    multiplesof2.push(numbers[k]*2);
}
console.log(multiplesof2);

// challenge 4
let tea=["green tea", "black tea", "chai", "oolong tea"];
let selectedtea =[];
for(let l=0; l<tea.length; l++){
    if(tea[l]==="chai"){
        break;
    }
    selectedtea.push(tea[l]);
}
console.log(selectedtea);

// challenge 5
let c =["london", "paris", "new york", "tokyo"];
let selectedcities =[];
for(let m=0; m<c.length; m++){
    if(c[m]==="new york"){
        continue;
    }
    selectedcities.push(c[m]);
}
console.log(selectedcities);

// challenge 6
let numbers2 = [1, 2, 3, 4, 5];
let smallnumbers =[];
for (const num of number2) {
    if(num===4){
        break;
    }
    smallnumbers.push(num); 
}
console.log(smallnumbers);

// challenge 7
let citiespopulation ={london:9000000, paris:2000000, newyork:8000000, tokyo:14000000};
let selectedcitiespopulation ={};
for (const city in citiespopulation) {
    if(city==="newyork"){
        continue;
    }    selectedcitiespopulation[city]=citiespopulation[city]; 
}
console.log(selectedcitiespopulation);