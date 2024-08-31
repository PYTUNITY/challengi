
import React, { useState,useEffect } from 'react';
import { Link } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/hooks'
import {Menu} from './Menu'
import Logo from '@/assets/images/logos/logo.png'
import './header.scss'
import '@/assets/styles/style.scss'
import {setLocalStorage,getLocalStorage,removeLocalStorage} from '../../utils/localstorage'
import { useSelector, useDispatch } from 'react-redux'
import {login,logout} from '../../reduxStore/slices/userSlice'
import {setPopup} from '../../reduxStore/slices/popupSlice'
import {Register} from '../authUser/Register'
import {Login} from '../authUser/Login'
import { Profile } from '../profile/Profile';
function Header() {
  const { theme, toggleTheme } = useTheme()
  const [isActive, setIsActive] = useState(false);
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [isRegisterActive, setIsRegisterActive] = useState(false);
  const [isLoginActive,setIsLoginActive] = useState(false);
  let userInfo = useSelector(state=>state.userAuth.user )
  const userData = JSON.parse(getLocalStorage('user'))
 const dispatch = useDispatch();
 const popup = useSelector((state)=>state.popUp)
 
  const toggleClass = () => {
    setIsActive(!isActive);
  };
  const openMenu = ()=>{
    setIsMenuActive(true)
  }

  const loginUser = ()=>dispatch(login({
    name: 'John Doe',
    age: 30,
    email: 'john.doe@example.com',
    role:'user',
    points:10
  }))
  const logoutUser = ()=>dispatch(logout())
const changePopup = (key:string,value:boolean)=>{
  dispatch(setPopup({name:key,value}))
}
  useEffect(()=>{
    if(userData){
      
    }
    dispatch(login({
      name: 'John Doe',
      age: 30,
      email: 'john.doe@example.com',
      role:'user'
    }))
  },[])

  return (
    <div className="header">
        <div className="headerContent">
          <div className="flex justify-between items-center">
            <div className='logo'>
              <Link to="/">
                <img src={Logo} alt="logo"  />
              </Link>
            </div>

            {userInfo && 
              <div className="point">
              <span>
                20 point 
              </span>
              <button type="button" className="buyPoint middle none font-sans center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none py-3 px-6 border border-blue-500 focus:ring-blue-200 active:opacity-[0.85] mr-3 text-center text-white text-[18px] font-normal normal-case hover:shadow-none rounded-full hover:opacity-1 focus:ring-0">buy points</button>
            </div>
            }
          </div>
          <ul className="list flex justify-between items-center gap-1 text-white text-base font-semibold  ">
            <li>
              <Link to="#" className="p-5 hover:text-black transition-colors	duration-500">
                Home
              </Link>
            </li>
            <li>
              <Link to="#"  className="p-5 hover:text-black transition-colors	duration-500">
                about
              </Link>
            </li>
            <li>
              <Link to="#"  className="p-5 hover:text-black transition-colors	duration-500">
                contact
              </Link>
            </li>
            
          </ul>
          <div className="flex flex-row items-center gap-4 p-1">
            <div className="flex justify-between items-center gap-4">
              {userInfo && 
                <>
                  <svg className="h-6 w-6 text-slate-100" style={{cursor:'pointer'}}  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <circle cx="11" cy="11" r="8" />  <line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                  <svg className="h-6 w-6 text-slate-100" style={{cursor:'pointer'}}   width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/>  <path d="M10 5a2 2 0 0 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" />  <path d="M9 17v1a3 3 0 0 0 6 0v-1" /></svg>
                </>
              }
              {userInfo && 
                <div className="user">
                <span onClick={toggleClass}>oussema</span>
                <ul className={isActive ? 'active userList' : 'userItem userList'}>
                <li>
                  <Link to="#" className="flex gap-3">
                    <svg className="h-6 w-6 text-slate-100"  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                    </svg>
                    home
                  </Link>
                </li>
                <li onClick={()=>changePopup('popupProfile',true)}>
                  <Link to="#" className="flex gap-3" >
                  <svg className="h-6 w-6 text-slate-100"  fill="none" viewBox="0 0 24 24" stroke="currentColor" >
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
              </div>
              }
            </div>
            
            <svg className=" h-6 w-6 text-slate-100" onClick={openMenu} id="menuIcon"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round">  <line x1="3" y1="12" x2="21" y2="12" />  <line x1="3" y1="6" x2="21" y2="6" />  <line x1="3" y1="18" x2="21" y2="18" /></svg>
            
            {!userInfo &&
              <div className='authUser'>
                <button onClick={()=>setIsLoginActive(true)} className="btn-header btn-signin middle none font-sans center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none py-2 px-8  active:opacity-[0.85] mr-3 text-center text-white text-[18px] font-normal normal-case rounded-full shadow-none hover:shadow-none bg-transparent hover:opacity-1">Login</button>
                <button onClick={()=>setIsRegisterActive(true)} className="btn-header btn-signup middle none font-sans center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none py-2 px-8  active:opacity-[0.85] mr-3 text-center text-white text-[18px] font-normal normal-case rounded-full shadow-none hover:shadow-none bg-transparent hover:opacity-1">Register</button>
              </div>
            }
            <Button variant="outline" size="icon" onClick={toggleTheme}>
              {theme === 'dark' ? <Sun /> : <Moon />}
            </Button>
          </div>
        </div>

      {isMenuActive && <div className='overlay'>
        <Menu setIsMenuActive={setIsMenuActive} isMenuActive={isMenuActive} setIsRegisterActive={setIsRegisterActive} />
      </div>}
      {isRegisterActive && 
       
        <Register isRegisterActive={isRegisterActive} setIsRegisterActive={setIsRegisterActive} />
        
      }
      {isLoginActive && 
          <Login isLoginActive={isLoginActive} setIsLoginActive={setIsLoginActive} />
      }
      {
        popup.popupProfile&&<Profile />
      }
    </div>
  )
}

export default Header
