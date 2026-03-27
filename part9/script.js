// example 1
document.getElementById("changetextbutton").addEventListener("click", function() {
    document.getElementById("paragraph-1").innerHTML = "Text has been changed!";
});
// example 2
document.getElementById("highlightfirstcity").addEventListener("click", function() {
    let citiesList = document.getElementById("citiesList");
    citiesList.firstElementChild.classList.add("highlight");
    
});

// example 3
document.getElementById("changeorder").addEventListener("click", function() {
    let coffeetype = document.getElementById("coffeetype");
    coffeetype.textContent = "expresso"});

// example 4
document.getElementById("addnewitem").addEventListener("click", function() {
    let newItem = document.createElement("li");
    newItem.textContent = "eggs";
    document.getElementById("shoppinglist").appendChild(newItem);
});

