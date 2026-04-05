import { toast } from "react-toastify";
import { useState } from "react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("")
  
  const handleUserInput = (e) => {
    setEmail(e.target.value)
  }
  
  const validateStep = () => {
    if(!email) {
        toast.warn("Enter your email first!")
    }
  }
    
  return (
    <div className='w-full h-screen flex justify-center items-center'>
      <form className='border border-1px p-8 rounded-sm bg-[#fffdf5] shadow-md shadow-[#d6d6d6]'>
       <div className='relative -top-1 flex justify-center '>
       <h1 className='text-[26px] font-semibold'>Reset Password</h1>   
       </div>
       <div className='flex flex-col gap-1 py-2.5'>
         <label htmlFor="email">Email</label>
         <input required value={email} onChange={handleUserInput} placeholder='Enter Your Email' className='border border-zinc-300 rounded-sm focus:outline-none px-3 py-1 bg-white' type="email" name="email" id="email" />
       </div>

        <div className='flex justify-center pt-4.5'>
         <button onClick={(e) => {
            validateStep()
            e.preventDefault()
            console.log(email);
         }} className='bg-sky-600 text-white rounded-sm size-40 h-10 hover:cursor-pointer'>Send Recovery Email</button> 
        </div>
      </form>  
    </div>
  )
}

export default ForgotPassword