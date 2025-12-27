import React from 'react'
import { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email, setemail] = useState("");
    const  [password, setpassword] = useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();
        handleLogin(email,password)

        
        setemail("");
        setpassword("");

    }


  return (
    <div className=' flex justify-center items-center h-screen w-screen bg-gray-950'>


    <div className='border-2 rounded-lg border-emerald-400 p-20'>

        <form className='flex flex-col items-center justify-center gap-6' onSubmit={(e)=>{
            handleSubmit(e);
        }}>
            <input onChange={(e)=>{
                
                setemail(e.target.value);
            }} value={email} type="email" placeholder='Enter your email' className='text-white outline-none  border-emerald-400 bg-transparent border-2 p-3 px-10 rounded-3xl placeholder:text-white text-xl'></input>
            
            <input onChange={(e)=>{
                setpassword(e.target.value);
            }} value={password} className='text-white bg-transparent border-2 outline-none border-emerald-400 p-3 px-10 mt-2 rounded-3xl placeholder:text-white text-xl'  type="password" placeholder='Enter your password'></input>
          
            <button className="border-2 ouline-none border-emerald-400 rounded-xl p-3 px-10 bg-emerald-400 text-lg font-bold mt-6 cursor-pointer text-white" type="submit">Log In</button>
        </form>
    </div>
        
    </div>
  )
}

export default Login