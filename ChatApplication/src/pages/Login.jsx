import React, { useState } from 'react'
import assets from '../assets/assets'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'


const Login = () => {


  const [currentState, setCurrentState] = useState("Sign up")
  const [fullname, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [bio, setBio] = useState("")
  const [isDataSubmitted, setIsDataSubmitted] = useState(false)


  const {login} = useContext(AuthContext)


const onSubmitHandler = (event)=>{
  event.preventDefault();


  if(currentState === 'Sign up' && !isDataSubmitted){
    setIsDataSubmitted(true)
    return;
  }


  login(currentState === "Sign up" ? 'signup' : 'login' , {fullname,email,password,bio})
}



  return (
    <div className='min-h-screen bg-[#070b14] bg-cover bg-center flex items-center justify-center gap-10 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl relative overflow-hidden px-5'>

      <div className='absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-400/10 rounded-full blur-[130px] pointer-events-none'></div>
      <div className='absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[130px] pointer-events-none'></div>
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none'></div>

       <img src={assets.logoone} alt="" className='w-[min(30vw,250px)] drop-shadow-[0_0_35px_rgba(34,211,238,0.15)] relative z-10'/>

       
      <form onSubmit={onSubmitHandler} className='relative z-10 w-full max-w-[390px] border border-white/10 bg-[#0d1320]/80 backdrop-blur-3xl text-white p-7 sm:p-8 flex flex-col gap-6 rounded-[30px] shadow-[0_30px_80px_rgba(0,0,0,0.6)] before:absolute before:inset-0 before:rounded-[30px] before:border before:border-cyan-400/[0.04] before:pointer-events-none'>
      <h2 className='font-semibold text-2xl flex justify-between items-center text-white'>
        {currentState}
        {isDataSubmitted && <img onClick={()=> setIsDataSubmitted(false)} src={assets.arrow_icon} alt="" className='w-5 cursor-pointer opacity-70 hover:opacity-100 transition-opacity'/>
}      </h2>


      {currentState === "Sign up" && !isDataSubmitted &&  (
        <input onChange={(e)=>setFullName(e.target.value)} value={fullname} 
        type="text" className='p-3.5 bg-white/[0.04] border border-white/10 text-white placeholder:text-slate-500 rounded-xl focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/10 transition-all' placeholder='Full Name' required/>
      )}


      {!isDataSubmitted  && (
        <>
        <input onChange={(e)=>setEmail(e.target.value)} value={email} 
        type="email" placeholder='Email Address' required className='p-3.5 bg-white/[0.04] border border-white/10 text-white placeholder:text-slate-500 rounded-xl focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/10 transition-all'/>
         <input onChange={(e)=>setPassword(e.target.value)} value={password} 
        type="password" placeholder='Password' required className='p-3.5 bg-white/[0.04] border border-white/10 text-white placeholder:text-slate-500 rounded-xl focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/10 transition-all'/>
        </>
      )}


      {
        currentState === "Sign up" && isDataSubmitted && (
          <textarea onChange={(e)=>setBio(e.target.value)} value={bio}
           rows={4} className='p-3.5 bg-white/[0.04] border border-white/10 text-white placeholder:text-slate-500 rounded-xl focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/10 transition-all resize-none' placeholder='Provide a short bio....' required></textarea>
        )
      }


      <button type='submit' className='py-3.5 bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500 text-slate-950 font-semibold rounded-xl cursor-pointer shadow-[0_8px_30px_rgba(34,211,238,0.15)] hover:shadow-[0_8px_35px_rgba(139,92,246,0.3)] hover:scale-[1.01] active:scale-[0.98] transition-all'>
        {currentState === "Sign up" ? "Create Account" : "Login Now"}
      </button>


      <div className='flex items-center gap-2 text-sm text-slate-500'>
        <input type="checkbox" name="" id="" className='accent-cyan-400 w-4 h-4 cursor-pointer' />
        <p>Agree to the terms and conditions.</p>
      </div>


      <div className='flex flex-col gap-2'>
        {currentState === "Sign up" ? (
          <p className='text-sm text-slate-500'>Already have an Account ? <span onClick={()=>{setCurrentState("Login"); setIsDataSubmitted(false)}} className='font-medium text-cyan-400 hover:text-violet-400 cursor-pointer transition-colors'>Login here</span></p>
          
        ) : (
          <p className='text-sm text-slate-500'>Create an Account <span onClick={()=>{setCurrentState("Sign up")}} className='font-medium text-cyan-400 hover:text-violet-400 cursor-pointer transition-colors'>Click here</span></p>
        )}


      </div>


       </form>
    </div>
  )
}


export default Login

