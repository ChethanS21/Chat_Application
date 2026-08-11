import { createContext } from "react";
// import Chatcontainer from "../src/components/Chatcontainer";
import { useState } from "react";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import toast from "react-hot-toast";
import { useEffect } from "react";

export const ChatContext=createContext()

export const ChatProvider=({children})=>{
    const [messages , setMessages]=useState([])
    const [users , setUsers]=useState([])
    const [selectUser , setSelectUser]=useState(null)
    const [unseenMessages, setUnseenMessages]=useState({})

    const {socket,axios} = useContext(AuthContext)

    // function to get all users for sidebar
    const getUsers = async()=>{
        try {
          const {data} =  await axios.get("/api/messages/users")
          if(data.success){
            setUsers(data.users)
            setUnseenMessages(data.unSeenMessages || {})
          }
        } catch (error) {
            toast.error(error.message)
        }
    }

    // function  to get messages for user
    const getMessages=async (userId)=>{
        try {
           const {data}= await axios.get(`/api/messages/${userId}`)
            if(data.success){
                setMessages(data.messages)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    // function to send message to a user
    const sendMessage = async (messageData)=>{
        try {
            const {data} = await axios.post(`/api/messages/send/${selectUser._id}`,messageData)
            if(data.success){
                setMessages((prevMessages)=>[...prevMessages,data.newMessage])
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    // function to sub to new message
    const subtoMessage = async ()=>{
        if(!socket) return;

        socket.on("newMessage",(newMessage)=>{
            if(selectUser && newMessage.senderId === selectUser._id){
                newMessage.seen = true
                setMessages((prevMessages)=>[...prevMessages,newMessage])
                axios.put(`/api/messages/mark/${newMessage._id}`)
            }
            else{
                setUnseenMessages((prevUnseenMessages)=>({
                    ...(prevUnseenMessages || {} ),[newMessage.senderId] :( prevUnseenMessages?.[newMessage.senderId] || 0)+ 1 
   
                }))
            }
        })
    }

    // funtion to unsub from message
    const unSubFromMessages = ()=>{
        if(socket) socket.off("newMessage")
    }

    useEffect(()=>{
        subtoMessage()
        return ()=> unSubFromMessages()
     
    },[socket,selectUser])

    const value ={
          messages,users,selectUser,getUsers,getMessages,sendMessage,setSelectUser,unseenMessages,setUnseenMessages
    }

    return (
        <ChatContext.Provider value={value}> 
        {children}
    </ChatContext.Provider>
    )
    
}