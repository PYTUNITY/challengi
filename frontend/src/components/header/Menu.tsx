import React from 'react'
import { Link } from 'react-router-dom'
import {setPopup} from '../../reduxStore/slices/popupSlice'
import './menu.scss'
import { useSelector,useDispatch } from 'react-redux'
import {login,logout} from '../../reduxStore/slices/userSlice'

export const Menu = ({setIsMenuActive,isMenuActive,setIsRegisterActive}) => {
  const closeMenu = ()=>{
    setIsMenuActive(false)
  }
  const popup = useSelector((state)=>state.popUp)
  let userInfo = useSelector(state=>state.userAuth.user )
  const dispatch = useDispatch();
  const changePopup = (key:string,value:boolean)=>{
    dispatch(setPopup({name:key,value}))
  }
  const registeropen = ()=>{
    setIsMenuActive(false)
    setIsRegisterActive(true)
  }
  return (
    <div className={isMenuActive ? 'open menu' : 'menu close '}>
      <div className="menuContent">
        <div className="menuTop flex justify-between items-center">
          <svg className="h-6 w-6 text-blue-500" onClick={closeMenu} style={{cursor:'pointer'}}   fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
          {userInfo&&
            <div>
              <h3>Oussema Omrani</h3>
              <span>20 point</span>
          </div>
          }
        </div>
        <div className="menuItem">
          <ul className="userList">
            {userInfo?
              <ul>
                <li>
                  <Link to="#" className="flex gap-3">
                    <svg className="h-6 w-6 text-slate-100"  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                    </svg>
                    home
                  </Link>
                </li>
                <li onClick={()=>changePopup('popupProfile',true)}>
                  <Link to="#" className="flex gap-3">
                  <svg className="h-6 w-6 text-slate-100"  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  profile
                  </Link>
                </li>
                <li>
                  <Link to="#" className="flex gap-3">
                  <svg className="h-6 w-6 text-slate-100"  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                  </svg>

                    cash
                  </Link></li>
                <li>
                  <Link to="#" className="flex gap-3">
                    <svg className="h-6 w-6 text-slate-100"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <polyline points="20 12 20 22 4 22 4 12" />  <rect x="2" y="7" width="20" height="5" />  <line x1="12" y1="22" x2="12" y2="7" />  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" /></svg>
                    gifts
                  </Link>
                </li>
                <li>
                  <Link to="#" className="flex gap-3">
                    <svg className="h-6 w-6 text-slate-100"  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    about
                  </Link>
                </li>
                <li>
                  <Link to="#" className="flex gap-3">
                    <svg className="h-6 w-6 text-slate-100"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/>  <rect x="4" y="13" rx="2" width="4" height="6" />  <rect x="16" y="13" rx="2" width="4" height="6" />  <path d="M4 15v-3a8 8 0 0 1 16 0v3" />  <path d="M18 19a6 3 0 0 1 -6 3" /></svg>
                    contact
                  </Link>
                </li>
                <li>
                  <Link to="#" className="flex gap-3">
                    <svg className="h-6 w-6 text-slate-100"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />  <polyline points="16 17 21 12 16 7" />  <line x1="21" y1="12" x2="9" y2="12" /></svg>
                    log out
                  </Link>
                </li>
              </ul>
           :
              <ul>
                <li>
                <Link to="#" className="flex gap-3">
                  <svg className="h-6 w-6 text-slate-100"  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                  </svg>

                  home
                </Link>
              </li>
              <li>
                <Link to="#" className="flex gap-3">
                  <svg className="h-6 w-6 text-slate-100"  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                  </svg>
                  about
                </Link>
              </li>
              <li>
                <Link to="#" className="flex gap-3">
                  <svg className="h-6 w-6 text-slate-100"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/>  <path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2" />  <path d="M20 12h-13l3 -3m0 6l-3 -3" /></svg>
                  LogIn
                </Link>
              </li>
              <li>
                <Link to="#" className="flex gap-3" onClick={registeropen}>
                <svg className="h-6 w-6 text-slate-100"  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
                </svg>
                Resiger
                </Link>
              </li>
              </ul>
            }
            
          </ul>
        </div>
      </div>

    </div>
  )
}
