function fetchdata(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const data={name:'John',age:30}
            resolve(data)
        },2000)
    })
}

fetchdata().then((data) => {
    console.log(data);
});