import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

    const authData = useContext(AuthContext)
    const data = authData.employees.task

  return (
    
   
    <div id="tasklist" className='bg-gray-600 rounded-xl p-4 flex flex-col gap-4 overflow-auto mt-8 h-60 '>
        
        {data.map((elem,idx)=>(
            return <div key={idx} className='bg-green-500 flex justify-between items-center p-4 rounded-xl font-semibold'>
            <h1>Sarthak</h1>
            <h1>Make UI design
            </h1>
            <h1>Status</h1>
        </div>
))}
        
        <div className='bg-green-500 flex justify-between items-center p-4 rounded-xl font-semibold'>
            <h1>Sarthak</h1>
            <h1>Make UI design
            </h1>
            <h1>Status</h1>
        </div>
        <div className='bg-green-500 flex justify-between items-center p-4 rounded-xl font-semibold'>
            <h1>Sarthak</h1>
            <h1>Make UI design
            </h1>
            <h1>Status</h1>
        </div>
        <div className='bg-green-500 flex justify-between items-center p-4 rounded-xl font-semibold'>
            <h1>Sarthak</h1>
            <h1>Make UI design
            </h1>
            <h1>Status</h1>
        </div>
    </div>
    
  )
}

export default AllTask