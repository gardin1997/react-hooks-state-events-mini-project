import React, {useState} from "react";
import CategoryFilter from "./CategoryFilter";
import NewTaskForm from "./NewTaskForm";
import TaskList from "./TaskList";

import { CATEGORIES, TASKS} from "../data";
console.log("Here's the data you're working with");
console.log({ CATEGORIES, TASKS });
 let Tasks=[...TASKS];
function App() {
  const [tasks,setTasks]=useState(Tasks);
  const[filter,setFilter]=useState("All");
  function deleteTask(text){
    Tasks=[...Tasks.filter((task)=>task.text!==text)]

    setTasks(filter==="All"?Tasks:Tasks.filter((task)=>task.category===filter));
  }
  function gestionFilter(categorie){
    setFilter(categorie);
    setTasks(categorie==="All"?Tasks:Tasks.filter((task)=>task.category===categorie));
  }
  function onTaskFormSubmit(newTask){
    Tasks=[...TASKS,newTask];
    setFilter("All");
    setTasks(Tasks);
  }

  return (
    <div className="App">
      <h2>My tasks</h2>
      <CategoryFilter categories={CATEGORIES} filter={filter} setFilter={gestionFilter}/>
      <NewTaskForm categories={CATEGORIES} onTaskFormSubmit={onTaskFormSubmit}/>
      <TaskList tasks={tasks} setTask={deleteTask}/>
    </div>
  );
}

export default App;
