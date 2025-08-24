import React from "react";

function CategoryFilter({categories,filter,setFilter}) {
  
  
  return (
    <div className="categories">
      <h5>Category filters</h5>
      {/* render <button> elements for each category here */
        categories.map((categorie)=><button className={categorie===filter?"selected":""} onClick={()=>setFilter(categorie)} key={categorie}>{categorie}</button>)
      }
    </div>
  );
}

export default CategoryFilter;
