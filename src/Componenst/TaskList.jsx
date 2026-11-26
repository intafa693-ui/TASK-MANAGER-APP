import React from 'react'

const TaskList = ({tasks,completeTask,deleteTask}) => {
  const toggleComplete= (idx)=>{
  const  updatedTask= {...tasks[idx], completed: !tasks[idx].completed}
         completeTask(updatedTask,idx)
  }
  return (
    <div className=' px-5  my-3 '>
      <ul>
        {tasks.map((val,idx)=>(
          <li className='flex justify-between items-center my-3 bg-amber-200 py-4 rounded-md' key={idx}>
            <div>
              <span className=' text-3xl font-normal tracking-tighter px-3'>{val.task}</span>
              <small className='relative bottom-1 text-xl' >({val.type},{val.catagery})</small>
            </div>

            <div className='flex gap-5 pr-5 '>
              <button className='py-2 px-3 bg-black rounded text-gray-300 font-bold cursor-pointer' onClick={()=>toggleComplete(idx)}
              >{val.completed ? 'Undo' : 'Complete'}</button>

              <button className='py-2 px-3 bg-black rounded text-gray-300 font-bold cursor-pointer' onClick={()=>deleteTask(idx)}
              >Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TaskList
