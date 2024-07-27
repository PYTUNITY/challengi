import React from 'react'
import {setLocalStorage,getLocalStorage,removeLocalStorage} from './localstorage.js'
import { useSelector } from 'react-redux'
import {Navigate, Outlet} from 'react-router-dom'
export const ProtectedRoute = ({role}) => {
 let userInfo = useSelector(state=>state.userAuth.user )
  
  if(!userInfo || !userInfo.role.includes(role) ){
    return <Navigate to="/" replace/>
  }
  return <Outlet />    
}
