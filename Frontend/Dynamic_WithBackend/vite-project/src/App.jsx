import { useState } from 'react'
import './App.css'

function App() {
  const [todoElement,setTodoElement]=useState("");
  const [todoList,setTodoList]=useState([]);

  const handelAdded = async () => {
  if (!todoElement) {
    alert("Please Enter");
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/addTodo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        todo: todoElement,
      }),
    });

    const result = await response.json();

    if (result.success) {
      setTodoList(result.data);
      setTodoElement("");
    }

    console.log(result);
  } catch (error) {
    console.error("Error adding todo:", error);
  }
};

const handelDelete = async (index) => {
  try {
    const res = await fetch(`http://localhost:3000/delete/${index}`, {
      method: "DELETE",
    });

    const data = await res.json();
    console.log("delete response:", data);
    if (data.success) {
      setTodoList(data.data);
      setTodoElement("");
    }
  } catch (error) {
    console.log("Delete API Fail", error);
  }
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
