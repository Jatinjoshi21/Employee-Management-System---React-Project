import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className='w-full  py-8 px-8 gap-3 flex'>
        <div className='bg-blue-500 p-8 rounded-xl w-[45%]'>
            <h1 className='text-4xl font-bold'>{data.taskCounts.newTask  }</h1>
            <h1 className='text-2xl font-bold mt-2'>New Task</h1>
        </div>
        <div className='bg-green-400 p-8 rounded-xl w-[45%] '>
            <h1 className='text-4xl font-bold'>{data.taskCounts.completed}</h1>
            <h1 className='text-2xl font-bold mt-2'>Completed</h1>
        </div>
        <div className='bg-yellow-400 p-8 rounded-xl w-[45%] '>
            <h1 className='text-4xl font-bold'>{data.taskCounts.active}</h1>
            <h1 className='text-2xl font-bold mt-2'>Accepted</h1>
        </div>
        <div className='bg-red-400 p-8 rounded-xl w-[45%] '>
            <h1 className='text-4xl font-bold'>{data.taskCounts.failedTask}</h1>
            <h1 className='text-2xl font-bold mt-2'>Failed</h1>
        </div>
    </div>
  )
}

export default TaskListNumber