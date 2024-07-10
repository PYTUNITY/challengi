import React from 'react'
import './menu.scss'
export const Menu = ({setIsMenuActive,isMenuActive}) => {
  const closeMenu = ()=>{
    setIsMenuActive(false)
  }
  console.log(isMenuActive)
  return (
    <div className={isMenuActive ? 'open menu' : 'menu close '}>
      <div className="menuContent">
        <div className="menuTop flex justify-between items-center">
          <svg className="h-6 w-6 text-blue-500" onClick={closeMenu} style={{cursor:'pointer'}}   fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
          <div>
            <h3>Oussema Omrani</h3>
            <span>20 point</span>
          </div>
        </div>
        <div className="menuItem">
          
        </div>
      </div>

    </div>
  )
}
