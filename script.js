let mainTodoElem=document.querySelector(".todo-lists-elem");
let inputvalue=document.getElementById("inputValue");


const getTodoListFromLocal=()=>{
    return JSON.parse(localStorage.getItem("youtubeTodoList"));
};

const addTodoListLocalStorage=(localTodoLists)=>{
    return localStorage.setItem("youtubeTodoList",JSON.stringify(localTodoLists));
};

let localTodoLists=getTodoListFromLocal()||[];

const addTodoDynamicElement=(currElem)=>{
    const divElem=document.createElement("div");
    divElem.classList.add("main_todo_div");
    divElem.innerHTML=`<li>${currElem}</li> <button class="deleteBtn">Delete</button>`;
    mainTodoElem.append(divElem);
}


const addTodoList=(e)=>{
    e.preventDefault();
    const todoListValue=inputvalue.value.trim();
    inputvalue.value="";
    
if(todoListValue!="" && !localTodoLists.includes(todoListValue)){
     localTodoLists.push(todoListValue);
     localTodoLists=[...new Set(localTodoLists)];
     console.log(localTodoLists);
     localStorage.setItem("youtubeTodoList",JSON.stringify(localTodoLists));

    addTodoDynamicElement(todoListValue);
}
}
const showTodoList=()=>{
    console.log(localTodoLists);

    localTodoLists.forEach((curElem)=>{
        addTodoDynamicElement(curElem);
    });
};

showTodoList();

const removeTodoElem=(e)=>{
    const todoToRemove=e.target;
    let todoListContent=todoToRemove.previousElementSibling.innerText;
    let parentElem=todoToRemove.parentElement;
    console.log(todoListContent);

    localTodoLists=localTodoLists.filter((curTodo)=>{
        return curTodo!=todoListContent.toLowerCase();
    });
    addTodoListLocalStorage(localTodoLists);
    parentElem.remove();
    console.log(localTodoLists);
    
};

mainTodoElem.addEventListener("click", (e)=>{
    e.preventDefault();
    if(e.target.classList.contains("deleteBtn")){
    removeTodoElem(e);
    }
});

document.querySelector(".btn").addEventListener("click",(e)=>{
    addTodoList(e);
});

   