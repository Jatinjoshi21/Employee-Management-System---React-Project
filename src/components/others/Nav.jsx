import React from 'react'

const Nav = ({data,handleLogOut}) => {
  return (
    <div className='p-8 flex justify-between items-center'>
        <div>

        <h1 className='text-2xl font-semibold'>Hello,</h1>
        <h1 className='text-3xl font-semibold'>{data.name}</h1>
        </div>
        <button onClick={handleLogOut} className="text-white bg-red-500 rounded-xl p-2 text-md font-semibold cursor-pointer">Log Out</button>
    </div>
  )
}

export default Nav