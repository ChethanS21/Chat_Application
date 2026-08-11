import React, { useEffect, useRef } from 'react'
import assets, { messagesDummyData } from '../assets/assets'
import { formatMessagetime } from '../library/utils'
import { useContext } from 'react'
import { ChatContext } from '../../context/ChatContext'
import { AuthContext } from '../../context/AuthContext'
import { useState } from 'react'
import toast from 'react-hot-toast'


const Chatcontainer = () => {
    const {messages, selectUser , setSelectUser, sendMessage , getMessages}= useContext(ChatContext)
    const { authUser , onlineUsers }= useContext(AuthContext)


    const scrollEnd = useRef()


    const [input,setInput]=useState('')


    // handling sending the message
    const handleSendMessage = async (e)=>{
        e.preventDefault()
        if(input.trim() === "") return null
        await sendMessage({text: input.trim()})
        setInput("")
 
    }


    // handling send an image
    const handleSendImage = async (e)=>{
        const file = e.target.files[0];
        if(!file || !file.type.startsWith("image/")){
            toast.error("select an image file")
            return;
        }
        const reader = new FileReader();
        reader.onloadend = async ()=>{
            await sendMessage({image: reader.result})
            e.target.value = ""
        }
        reader.readAsDataURL(file)
    }


    useEffect(()=>{
        if(selectUser){
            getMessages(selectUser._id)
        }
    },[selectUser])


    useEffect(()=>{
        if(scrollEnd.current && messages){
            scrollEnd.current.scrollIntoView({behavior:"smooth"})
        }
    },[])




  return selectUser ? (
    <div className='h-full overflow-hidden relative bg-[#0b101c]/60 backdrop-blur-xl'>

        {/* header of the chat */}
        <div className='flex items-center gap-3 py-4 px-5 border-b border-white/[0.07] bg-[#0d1320]/50 backdrop-blur-xl'>
            <div className='relative'>
                <img src={selectUser.profilePic || assets.avatar_icon} alt="" className='w-10 h-10 object-cover rounded-full border border-cyan-400/20'/>
                {onlineUsers.includes(selectUser._id) && <span className='absolute bottom-0 right-0 w-3 h-3 rounded-full bg-cyan-400 border-2 border-[#0d1320] shadow-[0_0_10px_rgba(34,211,238,0.8)]'></span>}
            </div>

            <p className='flex-1 text-base font-medium text-white flex items-center gap-2'>
                {selectUser.fullname}
            </p>

            <img onClick={()=>setSelectUser(null)} src={assets.arrow_icon} alt="" className='md:hidden max-w-7 p-1 opacity-70 hover:opacity-100 cursor-pointer'/>

            <div className='max-md:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.07] hover:border-cyan-400/30 transition-all'>
                <img src={assets.help_icon} alt="" className='max-w-5 opacity-70'/>
            </div>
        </div>


        {/* Chat box */}
        <div className='flex flex-col h-[calc(100%-125px)] overflow-y-auto p-4 pb-8 scrollbar-thin scrollbar-thumb-white/10'>
            {messages.map((msg,index)=>(
                <div key={index} className={`flex items-end gap-2 justify-end ${msg.senderId !== authUser._id && 'flex-row-reverse'}`}>
                    {msg.image ? (
                        <img src={msg.image} alt="" className='max-w-[230px] border border-white/10 rounded-2xl overflow-hidden mb-8 shadow-lg hover:border-cyan-400/30 transition-all'/>
                    ):(
                        <p className={`p-3 max-w-[250px] md:text-sm font-light rounded-2xl mb-8 break-all shadow-lg ${msg.senderId === authUser._id ? 'bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 text-white border border-cyan-400/10 rounded-br-md' : 'bg-white/[0.06] text-slate-200 border border-white/[0.08] rounded-bl-md'}`}>{msg.text}</p>
                    )}


                    <div className='text-center text-xs'>
                        <img src={msg.senderId === authUser._id ? authUser.profilePic || assets.avatar_icon : selectUser?.profilePic || assets.avatar_icon} alt="" className='w-7 h-7 object-cover rounded-full border border-white/10'/>
                        <p className='text-slate-600 mt-1'>{formatMessagetime(msg.createdAt)}</p>


                    </div>


                </div>
            ))}
            <div ref={scrollEnd}></div>
        </div>



{/* bottom chat */}
            <div className='absolute bottom-0 left-0 right-0 flex items-center gap-3 p-3 bg-gradient-to-t from-[#0b101c] via-[#0b101c]/95 to-transparent pt-6'>

                <div className='flex-1 flex items-center bg-white/[0.04] px-4 rounded-2xl border border-white/[0.08] focus-within:border-cyan-400/30 focus-within:bg-white/[0.06] transition-all shadow-lg'>

                    <input onChange={(e)=> setInput(e.target.value)} value={input} onKeyDown={(e)=>e.key === "Enter" ? handleSendMessage(e) : null} type="text" name="" id="" placeholder='Send a message...' className='flex-1 text-sm py-3 border-none rounded-lg outline-none text-white placeholder-slate-500 bg-transparent'/>

                    {/* image sender */}
                    <input onChange={handleSendImage} type="file" name="" id="image" accept='image/png, image/jpeg' hidden/>

                    <label htmlFor='image' className='p-2 rounded-xl hover:bg-cyan-400/10 transition-all'>
                        <img src={assets.gallery_icon} alt="" className='w-5 cursor-pointer opacity-60 hover:opacity-100'/>
                    </label>

                </div>

                <div onClick={handleSendMessage} className='w-11 h-11 flex items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 shadow-[0_5px_25px_rgba(34,211,238,0.2)] hover:shadow-[0_5px_30px_rgba(139,92,246,0.35)] hover:scale-105 active:scale-95 transition-all cursor-pointer'>
                    <img src={assets.send_button} alt="" className='w-6 brightness-0'/>
                </div>


            </div>


    </div>
  ) :(
    <div className='flex flex-col items-center justify-center gap-4 text-slate-500 bg-[#0b101c]/70 max-md:hidden relative overflow-hidden'>

        <div className='absolute w-72 h-72 bg-cyan-400/5 rounded-full blur-[100px]'></div>

        <div className='relative w-20 h-20 flex items-center justify-center rounded-3xl bg-white/[0.04] border border-white/[0.08] shadow-[0_0_40px_rgba(34,211,238,0.08)]'>
            <img src={assets.logotwo} alt="" className='max-w-12 opacity-80'/>
        </div>

        <p className='relative text-lg font-medium text-white'>Chat anytime, anywhere</p>
        <p className='relative text-xs text-slate-600'>Select a conversation to start messaging</p>

    </div>
  )
}


export default Chatcontainer

