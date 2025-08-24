import React from "react";
import Task from "./Task";
function TaskList({tasks,setTask}) {
  return (
    <div className="tasks">
      {/* display a list of tasks using Task component */
      tasks.map((task)=><Task key={task.text} text={task.text} category={task.category} setTask={setTask}/>)
      }
    </div>
  );
}

export default TaskList;
