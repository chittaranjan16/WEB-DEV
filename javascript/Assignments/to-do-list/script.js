let form1 = document.querySelector(".task-form");

let addBtn = document.querySelector(".task-add");
let taskName= document.querySelector(".task-input");

let list = document.querySelector(".list");


let taskdata = [];
let idcount = 0;


form1.addEventListener('submit', function(event){
    event.preventDefault();

    if(taskName.value.trim()===""){
        return;
    }

    let task = taskName.value.trim();
    // console.log(task);

    let newtask = {
        id : idcount++,
        taskName : task
    }

    taskdata.push(newtask);
    console.log(taskdata);

    taskName.value="";
    display(taskdata);
});



function display(arr){
    if (arr.length === 0) {
                list.innerHTML = "<li>Your List is Empty!</li>";
                return;
    }

    let str ="";

    for(let i = 0 ; i < arr.length ; i++){
        str+=`<li>
            <span>${arr[i].taskName}</span><button class="edit-btn" onclick="deleteTask(${arr[i].id})">✏️</button><button class="delete-btn">X</button>
        </li>`;
    }
    
    list.innerHTML = str;
}

display(taskdata);



function deleteTask(id){
    
}


