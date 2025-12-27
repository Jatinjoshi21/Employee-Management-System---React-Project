import React from 'react'

const AceptedTask = ({value}) => {
  return (
   <div className="bg-red-500 shrink-0 w-[30vw] rounded-xl h-[35vh] p-4">
        <div className="flex justify-between items-center">
          <div className="bg-red-400 w-fit px-2 py-1 rounded-xl">{value.category}</div>
          <div>{value.taskDate}</div>
        </div>
        <div className="mt-5">
          <h1 className="text-3xl font-bold">{value.title}</h1>
          <p className="text-lg">{value.description}</p>
        </div>
        <div className='flex  items-center p-2 mt-14'>
            <button className=' cursor-pointer mr-19 px-4 py-1 text-md font-semibold rounded-lg outline-none border-none bg-blue-500'>Mark as completed</button>
            <button className='cursor-pointer px-4 py-1  text-md font-semibold rounded-lg outline-none border-none bg-yellow-500'>Mark as failed</button>
        </div>
      </div>
  )
}

export default AceptedTask