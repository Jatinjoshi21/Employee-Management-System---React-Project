import React from 'react'

const FailedTask = ({value}) => {
  return (
   <div className="bg-yellow-500 shrink-0 w-[30vw] rounded-xl h-[35vh] p-4">
        <div className="flex justify-between items-center">
          <div className="bg-red-400 w-fit px-2 py-1 rounded-xl">{value.category}</div>
          <div>{value.taskDate}</div>
        </div>
        <div className="mt-5">
          <h1 className="text-3xl font-bold">{value.title}</h1>
          <p className="text-lg">{value.description}</p>
        </div>
        <button className='cursor-pointer mt-16 w-full text-md font-semibold bg-green-500 rounded-lg px-4 py-1'>Complete</button>
      </div>
  )
}

export default FailedTask