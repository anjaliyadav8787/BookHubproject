

import React, { useEffect, useState } from 'react'
import UserContext from './UserContext'

const UserState = ({children}) => {
    const[users,setUsers]=useState(()=>{
    const savedUser=localStorage.getItem("users")
   return savedUser ? JSON.parse(savedUser) : [];
    })

    const[loginUser,setLoginUser]=useState(()=>{
        const savedlogin=localStorage.getItem("loginUser");
        return  savedlogin ? JSON.parse(savedlogin) :[];
    })

    useEffect(()=>{
    localStorage.setItem("users" , JSON.stringify(users));
    },[users])


    useEffect(()=>{
        if(loginUser){
            localStorage.setItem("loginUser",JSON.stringify(loginUser));
        }else{
            localStorage.removeItem("loginUser")
        }
    },[loginUser])


    const registerUser=(user)=>{
    const exists =users.some(u=>u.email===user.email)
    if(exists){
        return { success: false, message: "Email already registered" };
    }
    setUsers([...users,user]);  
    return{success:true};
 }

 const handleloginUser=(email,password)=>{
 const found=users.find(u=>u.email === email && u.password === password);
//  if(found){
//     setLoginUser(found);
//     return {success:true,users:found};
//  }
//   return {success:false,message:"Invalid email or password"};

   if (!found) {
      return { success: false, message: "This email is not registered. Please register first." };
    }

     if (found.password !== password) {
      return { success: false, message: "Invalid password. Please try again." };
    }

    // if (loginUser && loginUser.email === email) {
    //   return { success: false, message: "You are already logged in!" };
    // }

      setLoginUser(found);
    return { success: true, user: found, message: "Login successful!" };
}

 const logoutUser = () => {
    setLoginUser(null);

 }
 

  return (
    <UserContext.Provider value={{registerUser,users,loginUser,handleloginUser,logoutUser}} > {children}</UserContext.Provider>
  )
}

export default UserState