import React from 'react'
import Nav from '../others/nav'
import TaskListNumber from '../others/TaskListNumber'
import Tasklist from '../TaskList/Tasklist'

const EmployeeDashboard = ({data,handleLogOut}) => {
  return (
    <div className='bg-gray-950 h-screen w-full text-white'>
        <Nav data={data} handleLogOut={handleLogOut}/>
        <TaskListNumber data={data}/>
        <Tasklist data={data}/>

    </div>
  )
}

export default EmployeeDashboard