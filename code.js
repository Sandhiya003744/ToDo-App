const inputBox= document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function clearAll() {
    listContainer.innerHTML = "";
    localStorage.removeItem("data");
}


function addTask() {
    if(inputBox.value === "") {
        alert("You must write something!");
    } 
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
        listContainer.appendChild(li);
        span.onclick = function() {
        li.remove();
        }
    }
    inputBox.value = "";
    saveData();
}

listContainer.addEventListener("click", function( e) {
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
}
},false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showData() {
    listContainer.innerHTML = localStorage.getItem("data") || "";
}
showData();