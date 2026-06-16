import { useState } from 'react'
import './App.css'

function App() {
  const [todoElement,setTodoElement]=useState("");
  const [todoList,setTodoList]=useState([]);

  const handelAdded=()=>{
    if(!todoElement){
      alert("Please Enter")
      return
    }
   const data= [...todoList,todoElement]
   console.log("array data",data)
   setTodoList(data)
   setTodoElement('')
  }

const handelDelete = (index) => {
  const newArray = [...todoList]; // copy array
  newArray.splice(index, 1);
  setTodoList(newArray);
};
  return (
  <> 
   <div className="mainContainer">
     <div className="todoContainer">
      <div>
        <input onChange={(e)=>setTodoElement(e.target.value)} value={todoElement} placeholder='Enter Todo'/>
      </div>
      <div>
        <button onClick={handelAdded}>+ Add</button>
      </div>
      <div>
        {/* {
          todoList?.map((item,index)=>{
            return <li key={index}>{item}</li>
          })
        } */}

        <table border="1">
  <thead>
    <tr>
      <th>#</th>
      <th>Todo Item</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    {todoList?.map((item, index) => (
      <tr key={index}>
        <td>{index + 1}</td>
        <td>{item}</td>
        <td>
          <button onClick={()=>setTodoElement(item)}>Edit</button>
          <button onClick={()=>handelDelete(index)}>Delete</button>
          </td>
      </tr>
    ))}
  </tbody>
</table>
      </div>
     </div>
   </div>
  </>
  )
}

export default App
