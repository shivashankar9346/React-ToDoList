import React from 'react'
import { useState } from 'react'

const ToDoList = () => {

    const [tasks,setTasks]=useState([])
    const [newTaskText, setNewTaskText] = useState("");

   const addTasks=()=>{
    if(newTaskText.trim()===""){
       alert ("Please enter something")
       return;
     }

     const newTask={
        id:Date.now(),
        text: newTaskText,
        completed:false,

     };
     setTasks([...tasks,newTask])
     setNewTaskText("")
   }

   const toggleTask=(id)=>{
    setTasks(
        tasks.map((task)=>
        task.id=== id ? { ...task,completed : !task.completed}:task)
    );
   };

   const deleteTask=(id)=>{
    setTasks(tasks.filter((task)=>task.id !==id))
   }

  return (
    <div className='Container'>
        <h1>To-Do-List</h1><hr style={{ border: "1px solid #e4dedeff" ,width:"100%"}} />
        <div className='input-feild'>
            <input type="text"placeholder='Enter Something'  value={newTaskText} onChange={(e) => setNewTaskText(e.target.value)}/>
            <button onClick={addTasks}>Add Task</button>
        </div><hr style={{ border: "1px solid #e4dedeff" ,width:"100%"}} />
    
          {tasks.length > 0 ? (
        <ul>
          {
          tasks.map((task) => (
            <div className=' task-list'>
                <div className='wrap-input'>
                    <input type="checkbox"  checked={task.completed} onChange={() => toggleTask(task.id)} />
                    <li key={task.id}   style={{
                       textDecoration: task.completed ? "line-through" : "none",
                       color: task.completed ? "gray" : "black",
                     }}>{task.text}</li>
                </div> 
                <div className='wrap-button'>
                    <button onClick={() => deleteTask(task.id)}>Delete</button>
                </div>
            </div>
          ))
          }
        </ul>
      ) : (
            <p id="para">No tasks added yet</p>
           
      )}

    </div>
  )
}

export default ToDoList