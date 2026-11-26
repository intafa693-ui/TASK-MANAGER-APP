import React from 'react'
import { useState } from 'react'
const TaskForm = ({addTask}) => {
    const [task, setTask] = useState('')
    const [type, setType] = useState('Medium')
    const [catagery, setCatagery] = useState('General');
    const handlerSubmit= (e)=>{
      e.preventDefault();
        if(task.trim()==''){
          return
        }
        addTask({task:task, type, catagery, completed:false})
        setTask('')
        setType('Medium')
        setCatagery('General')
        
    }
   
  return (
    <div>
      <form onSubmit={handlerSubmit} >
        <div  className='flex py-5 px-10 justify-between'>
        <div className='flex '>
            <input onChange={(e)=>(setTask(e.target.value))} className='px-3 py-4 border-none bg-gray-400 outline-none  rounded-tl-xl rounded-bl-xl text-2xl font-normal w-96' value={task}  type="text" />

            <button  type='submit' className='px-6 py-4 bg-amber-300 rounded-tr-xl rounded-br-xl cursor-pointer text-2xl font-bold'>Add</button>
            
        </div>
        <div className=' '>
            <select  value={type} onChange={(e)=>(setType(e.target.value))} className='bg-cyan-800 px-3 py-3 rounded font-bold outline-none mr-5 text-gray-300'>
                <option value='Medium'>Medium</option>
                <option value='High'>High</option>
                  <option value='Low'>Low</option>
            </select>
           
            <select value={catagery} onChange={(e)=>(setCatagery(e.target.value))} className='bg-cyan-800 px-3 py-3 rounded font-bold outline-none mr-5 text-gray-300'>
                <option  value="General">General</option>
                 <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                  
            </select>
            
        </div>
        </div>
      </form>
    </div>
  )
}

export default TaskForm
