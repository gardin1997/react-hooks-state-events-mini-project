
import React, {useState} from "react";

function NewTaskForm({categories,onTaskFormSubmit}) {
  const[controleForm,setControleForm]=useState({
    text: "",
    category: "",
  });

  function handleChange(e){
    const { name, value } = e.target;
    setControleForm(prev => ({ ...prev, [name]: value }));
  }

  

  return (
    <form onSubmit={()=>onTaskFormSubmit(controleForm)} className="new-task-form">
      <label>
        Details
        <input value={controleForm.text} onChange={handleChange} type="text" name="text" />
      </label>
      <label>
        Category
        <select value={controleForm.category}  onChange={handleChange} name="category">
          {/* render <option> elements for each category here */
            categories && categories.map((categorie)=>{
              if(categorie!=="All"){
                return(<option key={categorie} value={categorie}>{categorie}</option>);
              }
          })
          }
        </select>
      </label>
      <input  type="submit" value="Add task" />
    </form>
  );
}

export default NewTaskForm;
