import React from 'react'
import assets from '../assets/assets'
import { useContext } from 'react'
import { ChatContext } from '../../context/ChatContext'
import { AuthContext } from '../../context/AuthContext'
import { useEffect } from 'react'
import { useState } from 'react'

const RightsideBar = () => {
const {selectUser,messages}= useContext(ChatContext)
const {logout,onlineUsers}= useContext(AuthContext)
const [msgImages, setMsgImages]= useState([])

// get all the images from the messages and set them

useEffect(()=>{
setMsgImages(
messages.filter(msg=> msg.image).map(msg=>msg.image)
)

},[messages])



return selectUser && (
<div className={`bg-[#0b101c]/80 backdrop-blur-2xl text-white w-full relative overflow-y-auto border-l border-white/[0.07] ${selectUser ? "max-md:hidden" :""}`}>

    <div className='pt-12 pb-5 flex flex-col items-center gap-3 text-xs font-light mx-auto px-4'>

     <div className='relative'>
       <div className='absolute inset-[-5px] rounded-full bg-gradient-to-r from-cyan-400/20 to-violet-500/20 blur-md'></div>
       <img src={selectUser?.profilePic || assets.avatar_icon} alt="" className='relative w-24 h-24 object-cover rounded-full border-2 border-cyan-400/20 shadow-[0_0_30px_rgba(34,211,238,0.1)]'/>
       {onlineUsers.includes(selectUser._id) && (
         <span className='absolute bottom-1 right-1 w-4 h-4 rounded-full bg-cyan-400 border-[3px] border-[#0b101c] shadow-[0_0_12px_rgba(34,211,238,0.9)]'></span>
       )}
     </div>

     <h1 className='px-5 text-xl font-semibold mx-auto flex items-center gap-2 text-white'>
      {selectUser.fullName}
     </h1>

     <p className='px-5 mx-auto text-center text-slate-500 leading-relaxed'>
       {selectUser.bio}
     </p>

    </div>

    <div className='mx-5 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent'></div>

    <div className='px-5 pt-5 text-xs'>

      {/* media collections */}

      <div className='flex items-center justify-between mb-3'>
        <p className='text-slate-300 font-medium uppercase tracking-wider'>Media</p>
        <span className='text-slate-600'>{msgImages.length}</span>
      </div>

      <div className='max-h-[240px] overflow-y-auto grid grid-cols-2 gap-3 pr-1'>

          {msgImages.map((url,index)=>(
            <div key={index} onClick={()=>window.open(url)} className='cursor-pointer rounded-xl overflow-hidden bg-white/[0.04] border border-white/[0.07] hover:border-cyan-400/40 hover:scale-[1.02] transition-all duration-200 aspect-square'>

              <img src={url} alt="" className='w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity'/>

            </div>
          ))}

          {msgImages.length === 0 && (
            <div className='col-span-2 h-28 flex flex-col items-center justify-center rounded-2xl bg-white/[0.03] border border-dashed border-white/[0.08]'>
              <span className='text-slate-600 text-2xl mb-1'>⌁</span>
              <p className='text-slate-600'>No media shared</p>
            </div>
          )}

      </div>

    </div>

    <button onClick={()=> logout()} className='absolute bottom-6 left-5 right-5 bg-white/[0.04] hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 border border-white/[0.08] hover:border-rose-400/30 text-sm font-medium py-3 rounded-xl cursor-pointer transition-all duration-200'>
      Logout
    </button>

</div>

)
}

export default RightsideBar

