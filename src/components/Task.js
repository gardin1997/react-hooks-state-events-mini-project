import React from "react";

function Task({text,category,setTask}) {
  
  
  return (
    <div className="task">
      <div className="label">{category}</div>
      <div className="text">{text}</div>
      <button onClick={()=>setTask(text)} className="delete">X</button>
    </div>
  );
}

export default Task;
