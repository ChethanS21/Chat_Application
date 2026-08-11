import React from 'react'
import { useNavigate } from 'react-router-dom'
import assets from '../assets/assets';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { ChatContext } from '../../context/ChatContext';
import { useState } from 'react';
import { useEffect } from 'react';


const Sidebar = () => {
    const {getUsers, users , selectUser , setSelectUser , unseenMessages, setUnseenMessages


    } = useContext(ChatContext)
    const {logout , onlineUsers} = useContext(AuthContext)


    const [input,setInput] = useState(false)
    const navigate = useNavigate();



    const filteredUser = input ? users.filter((user)=>user.fullname.toLowerCase().includes(input.toLowerCase())) : users;


    useEffect(()=>{
        getUsers();
       
    },[onlineUsers])
  return (
    <div className={`bg-[#0b101c]/90 backdrop-blur-2xl h-full p-5 overflow-y-auto text-white border-r border-white/[0.07]
     ${selectUser ? "max-md:hidden" :''}`}>

        <div className='pb-5'>

            <div className='flex justify-between items-center'>
                <img src={assets.logo_three} alt="logo" className='max-w-40 drop-shadow-[0_0_20px_rgba(34,211,238,0.08)]'/>

                <div className='relative py-2 group'>
                    <div className='w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] group-hover:border-cyan-400/30 group-hover:bg-cyan-400/5 transition-all'>
                        <img src={assets.menu_icon} alt="logo" className='max-h-5 cursor-pointer opacity-70 group-hover:opacity-100'/>
                    </div>

                    <div className='absolute top-full right-0 z-20 w-36 p-2 rounded-2xl bg-[#101827]/95 backdrop-blur-2xl border border-white/[0.1] text-gray-100 hidden group-hover:block shadow-[0_15px_40px_rgba(0,0,0,0.5)]'>

                        <p onClick={()=>navigate('/profile')} className='cursor-pointer text-sm px-3 py-2.5 rounded-xl hover:bg-cyan-400/10 hover:text-cyan-400 transition-all'>
                            Edit Profile
                        </p>

                        <hr className='my-1 border-white/[0.07]'/>

                        <p onClick={()=> logout()} className='cursor-pointer text-sm px-3 py-2.5 rounded-xl hover:bg-rose-500/10 hover:text-rose-400 transition-all'>
                            Logout
                        </p>

                    </div>   
                </div>
            </div>


            {/* Search Bar design */}
            <div className='bg-white/[0.04] border border-white/[0.08] rounded-2xl flex items-center gap-3 py-3 px-4 mt-5 focus-within:border-cyan-400/30 focus-within:bg-white/[0.06] transition-all'>

                <img src={assets.search_icon} alt="search" className='w-3.5 opacity-50' />

                <input onChange={(e)=>setInput(e.target.value)} type="text" className='bg-transparent border-none outline-none text-white text-xs placeholder:text-slate-600 flex-1' placeholder='Search User...' />

            </div>
        </div>


{/* User message details */}
        <div className='flex flex-col gap-1'>

            {filteredUser.map((user,index)=>(
                <div onClick={()=>{setSelectUser(user); 
                setUnseenMessages(prev=>({...prev,[user._id]:0})) }} key={index} className={`relative flex items-center gap-3 p-3 pl-3 rounded-2xl cursor-pointer max-sm:text-sm border border-transparent transition-all duration-200
                ${selectUser?._id === user._id ? 'bg-gradient-to-r from-cyan-400/10 to-violet-500/10 border-cyan-400/10 shadow-[0_5px_20px_rgba(34,211,238,0.05)]' : 'hover:bg-white/[0.04] hover:border-white/[0.05]'}`}>

                    <div className='relative flex-shrink-0'>

                        <img src={user?.profilePic || assets.avatar_icon} alt="" className='w-11 h-11 object-cover rounded-full border border-white/[0.08]'/>

                        {(onlineUsers ?? []).includes(user._id) && (
                            <span className='absolute bottom-0 right-0 w-3 h-3 rounded-full bg-cyan-400 border-2 border-[#0b101c] shadow-[0_0_9px_rgba(34,211,238,0.8)]'></span>
                        )}

                    </div>

                    <div className='flex flex-col leading-5 min-w-0'>

                        <p className='text-sm font-medium text-slate-200 truncate'>
                            {user.fullname}
                        </p>

                        {
                            (onlineUsers ?? []).includes(user._id)
                            ? <span className='text-cyan-400 text-xs'>Online</span>
                            : <span className='text-slate-600 text-xs'>Offline</span>
                        }


                    </div>

                    {unseenMessages?.[user._id] > 0 && <p className='absolute top-3 right-3 text-[10px] font-semibold h-5 min-w-5 px-1 flex justify-center items-center rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.25)]'>{unseenMessages[user._id]}</p>}

                </div>
            ))}


        </div>



    </div>
  )
}


export default Sidebar
