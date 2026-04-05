import { useEffect, useState } from 'react'

import { toast } from 'react-toastify'

const Login = () => {
  const [formData, setFormData] = useState({email: '', password: ''})
  
  const handleUserInput = (e) => {
    setFormData(prevState => ({
      ...prevState,
      [e.target.name]: e.target.value
    }))
  }

  const validateStep = () => {
    if(!formData.email) {
        toast.warn("Enter your email first!")
    } else if(!formData.password) {
        toast.warn("Enter your password first!")
    }} 
  return (
    <div className='w-full h-screen flex justify-center items-center'>
      <form className='border border-1px p-8 rounded-sm bg-[#fffdf5] shadow-md shadow-[#d6d6d6]'>
       <div className='relative -top-1 flex justify-center '>
       <h1 className='text-3xl font-semibold'>Login</h1>   
       </div>
       <div className='flex flex-col gap-1 pb-2'>
         <label htmlFor="email">Email</label>
         <input required onChange={handleUserInput} placeholder='Enter Your Email' className='border border-zinc-300 rounded-sm focus:outline-none px-3 py-1 bg-white' type="email" name="email" id="email" />
       </div>

       <div className='flex flex-col gap-1 pb-4'>
         <label htmlFor="password">Password</label>
         <input required onChange={handleUserInput} placeholder='Enter Your Password' className='border border-zinc-300 rounded-sm focus:outline-none px-3 py-1 bg-white' type="password" name="password" id="password" />
         <div className='flex justify-center pt-1'>
           <button className='text-[14px] hover:cursor-pointer hover:underline text-[#747477] hover:text-[#3c3c3e]'>Forgot Password?</button>
         </div>
         <div className='flex text-[12px] gap-1'>
          <p>Don't have an account?</p>
          <a href="" className='text-blue-600 hover:underline hover:text-blue-800'>Create Account</a>
         </div>
       </div>
        <div className='flex justify-center'>
         <button onClick={(e) => {
          validateStep()
          e.preventDefault()
          console.log(formData);
         }} className='bg-sky-600 text-white rounded-sm px-12 py-2.5 hover:cursor-pointer'>Sign in</button> 
        </div>
      </form>  
    </div>
  )
}

export default Login