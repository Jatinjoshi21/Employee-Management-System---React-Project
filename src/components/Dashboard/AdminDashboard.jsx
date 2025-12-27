import React from 'react'
import Nav from '../others/nav'
import CreateTask from '../others/CreateTask'
import AllTask from '../others/AllTask'

const AdminDashboard = ({data,handleLogOut}) => {
  return (
    <div className='w-full h-screen bg-gray-950 text-white p-6'>
        <Nav data={data} handleLogOut={handleLogOut}/>
        <CreateTask/>
        <AllTask/>
    </div>
  )
}

export default AdminDashboard