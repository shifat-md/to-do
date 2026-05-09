let input = document.getElementById("enpoot")
let taskList = document.getElementById("taskList")

let haatClick = () => {
    let list = document.createElement("li");
    taskList.appendChild(list);
    list.innerHTML =`<span>${input.value}</span>
    <button onclick="this.parentElement.remove()">Delete</button>
    <button class="editBtn">Edit</button>
    `;
    list.onclick = () => {
        if (list.style.textDecoration === "line-through") {
            list.style.textDecoration = "none"
        } else {
            list.style.textDecoration = "line-through"
        }  
    }
    let editBtn = list.querySelector(".editBtn");
    let span = list.querySelector("span");
    editBtn.onclick = () => {
        let editkorbo = prompt("Editz:", span.innerText);
        if (editkorbo !== null && editkorbo.trim() !== "") {
            span.innerText = editkorbo;
            span.style.textDecoration = "none"; 
        }
    }

    input.value = ""; 
}