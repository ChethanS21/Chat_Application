import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import assets from '../assets/assets';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';


const Profilepage = () => {


  const {authUser,updateProfile} = useContext(AuthContext)


  const[selectImage, setSelectImage]=useState(null)
  const navigate = useNavigate();
  const[name,setName]=useState(authUser.fullname)
  const[bio,setBio]=useState(authUser.bio)
  const handleSubmit = async (e)=>{
    e.preventDefault();
    if(!selectImage){
      await updateProfile({fullname:name, bio})
      navigate('/')
      return
    }
    const reader=new FileReader()
    reader.readAsDataURL(selectImage)
    reader.onload=async ()=>{
      const base64Image = reader.result
      await updateProfile({profilePic: base64Image,fullname:name,bio})
       navigate('/')
    }
  }


  return (
    <div className='min-h-screen bg-[#070b14] bg-cover bg-center flex items-center justify-center relative overflow-hidden px-5'>

      <div className='absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-400/10 rounded-full blur-[130px] pointer-events-none'></div>
      <div className='absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[130px] pointer-events-none'></div>
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none'></div>
      
      <div className='relative z-10 w-5/6 max-w-3xl bg-[#0d1320]/85 backdrop-blur-3xl text-slate-300 border border-white/10 flex items-center justify-between max-sm:flex-col-reverse rounded-[32px] shadow-[0_30px_90px_rgba(0,0,0,0.65)] overflow-hidden before:absolute before:inset-0 before:rounded-[32px] before:border before:border-cyan-400/[0.04] before:pointer-events-none'>

        <form onSubmit={handleSubmit} action="" className='relative z-10 flex flex-col gap-5 p-8 sm:p-10 flex-1 w-full'>
          <h3 className='text-2xl font-semibold text-white'>Profile details</h3>

          <label htmlFor="avatar" className='flex items-center gap-4 cursor-pointer group'>
            <input onChange={(e)=>setSelectImage(e.target.files[0])} type="file" name="" id="avatar" accept='.png, .jpg, .jpeg' hidden/>
            <img src={selectImage ? URL.createObjectURL(selectImage) : assets.avatar_icon} alt="" className={`w-14 h-14 object-cover border border-white/10 bg-white/[0.04] p-1 rounded-2xl group-hover:border-cyan-400/50 transition-all ${selectImage && 'rounded-full'}`}/>
            <span className='text-slate-400 group-hover:text-cyan-400 transition-colors'>Upload Profile Pic</span>
          </label>


          <input onChange={(e)=>setName(e.target.value)} value={name} 
          type="text" name="" id="" required placeholder='Your Name' className='p-3.5 bg-white/[0.04] border border-white/10 text-white placeholder:text-slate-500 rounded-xl focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/10 transition-all'/>

          <textarea onChange={(e)=>setBio(e.target.value)} value={bio} name="" id="" 
          required placeholder='Write Profile Bio' className='p-3.5 bg-white/[0.04] border border-white/10 text-white placeholder:text-slate-500 rounded-xl focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/10 transition-all resize-none' rows={4}></textarea>
          
          <button type='submit' className='bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500 text-slate-950 font-semibold p-3.5 rounded-xl text-lg cursor-pointer shadow-[0_8px_30px_rgba(34,211,238,0.12)] hover:shadow-[0_8px_35px_rgba(139,92,246,0.3)] hover:scale-[1.01] active:scale-[0.98] transition-all'>Save</button>
        </form>

        <div className='relative z-10 flex items-center justify-center px-8 sm:px-10'>
          <img src={authUser?.profilePic|| assets.logo_icon} alt="" className={`w-44 h-44 object-cover rounded-full mx-4 sm:mx-8 border-4 border-cyan-400/20 shadow-[0_0_45px_rgba(34,211,238,0.12)] ${selectImage && 'rounded-full'}`}/>
        </div>

      </div>
    </div>
  )
}


export default Profilepage

