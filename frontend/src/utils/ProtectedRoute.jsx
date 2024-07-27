import React from 'react'
import {setLocalStorage,getLocalStorage,removeLocalStorage} from './localstorage.js'
import {Navigate, Outlet} from 'react-router-dom'
export const ProtectedRoute = ({role}) => {
  const userData = JSON.parse(getLocalStorage('user'))
  
    if(!userData || !userData.role.includes(role) ){
      return <Navigate to="/" replace/>
    }
    return <Outlet />
    
}
