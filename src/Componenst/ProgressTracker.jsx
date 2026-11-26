import React from 'react'

const ProgressTracker = ({tasks}) => {
  const completedTask= tasks.filter((t)=>t.completed).length;
  const totalTask= tasks.length;
  const persantage= totalTask== 0 ? 0 : (completedTask/totalTask) * 100;
  return (
    <div>
      <div className='text-white'>
        <h1 className='text-center'>{completedTask} out of {totalTask} complete </h1>
        <div className=''  style={{width:`${persantage}%`}} >
           <div className='py-2 bg-amber-300 mx-5 rounded  my-2'>

            </div> 
        </div>
      </div>
    </div>
  )
}

export default ProgressTracker
