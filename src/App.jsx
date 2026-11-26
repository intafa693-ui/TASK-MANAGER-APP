import React, { useEffect } from 'react'
import Header from './Componenst/Header'
import TaskForm from './Componenst/TaskForm'
import TaskList from'./Componenst/TaskList'
import ProgressTracker from './Componenst/ProgressTracker'
import { useState } from 'react'
const App = () => {
  const [tasks, setTasks] = useState([]);

   useEffect(()=>{
    localStorage.setItem('task',JSON.stringify(tasks) )
    
   })
   
  const addTask= (task)=>{
    setTasks([...tasks,task])
  }
  const completeTask=(completedTask,idx)=>{
     const newTask= [...tasks]
         newTask[idx]= completedTask
         setTasks(newTask)
  }
  const deleteTask=(idx)=>{
    setTasks(tasks.filter((_,i)=>(i!=idx)))
  }
  return (
    <div >
      <Header/>
      <TaskForm addTask={addTask} />
      <TaskList tasks={tasks} completeTask={completeTask} deleteTask={deleteTask}  /> 
      <ProgressTracker tasks={tasks}/>
    </div>
  )
}

export default App
