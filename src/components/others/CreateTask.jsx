import React from 'react'

const CreateTask = () => {
  return (
    <div>
        <form className="flex bg-gray-600 p-5 rounded-xl justify-between items-center">
            <div className='flex flex-col w-[45%]'>

            <label>Task Title</label>
            <input type="text" placeholder='Make a UI design' className='rounded-lg border-white p-2 mt-2 outline-none border-2 mb-4 placeholder:text-white '></input>
            <label>Date</label>
            <input type="date" className='rounded-lg border-white p-2 mt-2 outline-none border-2 mb-4 placeholder:text-white '></input>
            <label>Assign to</label>
            <input type="text" className='rounded-lg border-white p-2 mt-2 outline-none border-2 mb-4 placeholder:text-white ' placeholder='Employee Name'></input>
            <label>Category</label>
            <input type="text" className='rounded-lg border-white p-2 mt-2 outline-none border-2 mb-4 placeholder:text-white ' placeholder='design, dev, etc'></input>
            </div>
            <div className='flex flex-col'>

            <label >Description</label>
            <textarea placeholder='Task description' className='outline-none border-2 border-white w-[40vw] h-[35vh] mt-2 p-2 rounded-xl placeholder:text-white '></textarea>
            <button className='rounded-xl px-5 py-3 cursor-pointer text-xl font-semibold bg-green-600 mt-5' type='submit'>Create Task</button>
            </div>
        </form>
    </div>
  )
}

export default CreateTask