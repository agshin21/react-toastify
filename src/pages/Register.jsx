import { toast } from 'react-toastify';
import { useState } from 'react'

const Register = () => {
  const [step, setStep] = useState(1)  
  const [formData, setFormData] = useState({name: '', surname: '', email: '', password: '', age: ''})
  
  const handleUserInput = (e) => {
    setFormData(prevState => ({
      ...prevState,
      [e.target.name]: e.target.value
    }))
  }

  const validateStep = () => {
    if(!formData.name) {
        toast.warn("Enter your name first!")
    } else if(!formData.surname) {
        toast.warn("Enter your surname first!")
    } else if(!formData.age) {
        toast.warn("Enter your age first!")
    } else {
        setStep(2)
    }}
  
  return (
    <div className='w-full h-screen flex justify-center items-center'>
      <form className='border border-1px p-8 rounded-sm bg-[#fffdf5] shadow-md shadow-[#d6d6d6]'>
       <div className='relative -top-1 flex justify-center '>
       <h1 className='text-3xl font-semibold'>Register</h1>   
       </div>
       {
        step === 1 ? <>
       <div className='flex flex-col gap-1 pb-2'>
         <label htmlFor="name">Name</label>
         <input required value={formData.name} onChange={handleUserInput} placeholder='Enter Your Name' className='border border-zinc-300 rounded-sm focus:outline-none px-3 py-1 bg-white' type="text" name="name" id="name" />
       </div>

       <div className='flex flex-col gap-1 pb-2'>
         <label htmlFor="surname">Surname</label>
         <input required value={formData.surname} onChange={handleUserInput} placeholder='Enter Your Surname' className='border border-zinc-300 rounded-sm focus:outline-none px-3 py-1 bg-white' type="text" name="surname" id="surname" />
       </div> 

       <div className='flex flex-col gap-1 pb-2'>
         <label htmlFor="age">Age</label>
         <input required min={1} value={formData.age} onChange={handleUserInput} placeholder='Enter Your Age' className='border border-zinc-300 rounded-sm focus:outline-none px-3 py-1 bg-white' type="number" name="age" id="age" />
         <div className='flex text-[14px] gap-1'>
          <p>Already have an account?</p>
          <a href="" className='text-blue-600 hover:underline hover:text-blue-800'>Login</a>
        </div>
       </div>
        
        <div className='flex justify-center'>
          <button onClick={validateStep} className='bg-sky-600 text-white rounded-sm px-12 py-2.5 hover:cursor-pointer'>Next</button>
        </div>
        </> : <>
        <div className='flex flex-col gap-1 pb-2'>
         <label htmlFor="email">Email</label>
         <input required value={formData.email} onChange={handleUserInput} placeholder='Enter Your Email' className='border border-zinc-300 rounded-sm focus:outline-none px-3 py-1 bg-white' type="email" name="email" id="email" />
       </div>

       <div className='flex flex-col gap-1 pb-4'>
         <label htmlFor="password">Password</label>
         <input required value={formData.password} onChange={handleUserInput} placeholder='Enter Your Password' className='border border-zinc-300 rounded-sm focus:outline-none px-3 py-1 bg-white' type="password" name="password" id="password" />
        <div className='flex text-[14px] gap-1'>
          <p>Already have an account?</p>
          <a href="" className='text-blue-600 hover:underline hover:text-blue-800'>Login</a>
        </div>
       </div>
        <div className='flex justify-center'>
         <button onClick={(e) => {
          e.preventDefault()  
          console.log(formData);
         }} className='bg-sky-600 text-white rounded-sm px-12 py-2.5 hover:cursor-pointer'>Sign up</button> 
        </div>
        </>
       }
      </form>  
    </div>
  )
}

export default Register