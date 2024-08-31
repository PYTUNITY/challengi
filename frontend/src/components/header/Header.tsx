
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
import {Register} from '../authUser/Register'
import {Login} from '../authUser/Login'
function Header() {
  const { theme, toggleTheme } = useTheme()
  const [isActive, setIsActive] = useState(false);
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [isRegisterActive, setIsRegisterActive] = useState(false);
  const [isLoginActive,setIsLoginActive] = useState(false);
  let userInfo = useSelector(state=>state.userAuth.user )
  const userData = JSON.parse(getLocalStorage('user'))
 const dispatch = useDispatch();
  console.log(userInfo)
  const toggleClass = () => {
    setIsActive(!isActive);
  };
  const openMenu = ()=>{
    setIsMenuActive(true)
  }
  console.log(isRegisterActive)

  const loginUser = ()=>dispatch(login({
    name: 'John Doe',
    age: 30,
    email: 'john.doe@example.com',
    role:'user',
    points:10
  }))
  const logoutUser = ()=>dispatch(logout())

  useEffect(()=>{
    if(userData){
      dispatch(login(userData))
    }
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
                    <Link to="#">
                     profile
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      cash
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      gift
                    </Link></li>
                  <li>
                    <button onClick={logoutUser}>log out</button>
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
      
    </div>
  )
}

export default Header
