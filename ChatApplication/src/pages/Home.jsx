import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Chatcontainer from '../components/Chatcontainer'
import RightsideBar from '../components/RightsideBar'
import { useContext } from 'react'
import { ChatContext } from '../../context/ChatContext'


const Home = () => {


    const {selectUser} = useContext(ChatContext)


  return (
    <div className='w-full h-screen bg-[#070b14] sm:px-[3%] lg:px-[6%] xl:px-[9%] sm:py-[2.5%] flex items-center justify-center relative overflow-hidden'>
        <div className='absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none'></div>
        <div className='absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[120px] pointer-events-none'></div>

        <div className={`w-full h-full max-w-[1550px] bg-[#0d1320]/90 backdrop-blur-3xl border border-cyan-400/10 shadow-[0_30px_100px_rgba(0,0,0,0.65)] rounded-[35px] overflow-hidden grid grid-cols-1 relative
        before:absolute before:inset-0 before:rounded-[35px] before:border before:border-white/[0.03] before:pointer-events-none
        ${selectUser ? 'md:grid-cols-[0.85fr_1.7fr_0.9fr] xl:grid-cols-[0.9fr_2fr_1fr]': 'md:grid-cols-2'}`}>
            <Sidebar ></Sidebar>
            <Chatcontainer></Chatcontainer>
            <RightsideBar ></RightsideBar>
        </div>
    </div>
  )
}


export default Home