import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate , Outlet } from 'react-router-dom'
import './profile.scss'
import { Information } from './Information'
import { Security } from './Security'
import { Verification } from './Verification'
import {setPopup} from '@/reduxStore/slices/popupSlice'
export const Profile = () => {
 const popup = useSelector((state)=>state.popUp)
 const dispatch = useDispatch()
 const [activeIndex, setActiveIndex] = useState(0);

 const items = [
   { id: 1, name: 'Information', content: <Information /> },
   { id: 2, name: 'Security', content: <Security/> },
   { id: 3, name: 'Verification', content: <Verification /> },
 ];
 console.log(popup)
 const closeProfile = ()=>{
  dispatch(setPopup({name:'popupProfile',value:false}))
 
  
 }
  return (
    <div className='popup'>
      <div className="overlay">
        <div className="popup_content px-6">
          <div className="popupTop flex justify-between items-center desktop:h-auto xs:h-16 xs:bg-white  xs:w-full">
            <h2 className=" text-2xl font-semibold">Profile</h2>         
            <svg className=" h-6 w-6 text-blue-500" onClick={closeProfile}  style={{cursor:'pointer'}}   fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
          </div>
          <div className='popup-profile '>
          <ul className='profile_list flex items-center '>
            {items.map((item, index) => (
              <li
                style={{cursor:'pointer'}}
                key={item.id}
                onClick={() => setActiveIndex(index)} // Set the active item on click
                className={activeIndex === index ? 'active text-sm p-4' : ' text-sm p-4'} // Conditionally apply the active class
              >
                {item.name}
              </li>
            ))}
            
          </ul>
          {activeIndex !== null && (
            <>
              {items[activeIndex].content}
            </>
            )}
          </div>
        </div>
        
      </div>
    </div>
  )
}
