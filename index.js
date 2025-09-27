const addPushBtn = document.querySelector("#push");
const newTask = document.querySelector("#newtask input");

addPushBtn.onclick = () => {
  const newTaskValue = newTask.value; // get latest value
  if (newTaskValue.length == 0) {
    alert("Please enter a value");
  } else {
    const listTasks = document.querySelector("#tasks");
    listTasks.innerHTML += `
      <div class='task'>
        <span id='taskname'>${newTaskValue}</span>
        <button class='delete'>
          <i class="far fa-trash-alt"></i>
        </button>
      </div>
    `;

    var current_tasks = document.querySelectorAll(".delete");
    for (var i = 0; i < current_tasks.length; i++) {
      current_tasks[i].onclick = function () {
        this.parentNode.remove();
      };
    }

    var tasks = document.querySelectorAll(".task");
    for (var i = 0; i < tasks.length; i++) {
      tasks[i].onclick = function () {
        this.classList.toggle("completed");
      };
    }
    newTask.value = ""; // reset field
  }
};
