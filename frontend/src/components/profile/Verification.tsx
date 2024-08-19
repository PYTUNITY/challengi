import React, { useState } from 'react'
import './verification.scss'
import { VerificationForm } from './VerificationForm'
export const Verification = () => {
  const [activeIndex,setActiveIndex] = useState(-1)
  const items = [
    { id: 1, name: 'level 1',className:'item1', content: <VerificationForm /> },
    { id: 2, name: 'leve 2',className:'item2',  content: "  level 2 level 2 level 2 level 2 level 2 level 2 level 2 level 2 level 2 level 2 level 2 level 2 level 2 level 2 " },
    { id: 3, name: 'level 3',className:'item3', content: "  level 3level 3 level 3 level 3 level 3 level 3 level 3 level 3 level 3 level 3 level 3 level 3 level 3 level 3 " },
  ];
  
  return (
    <div className='verification pl-4'>
      
        {items&&
          items.map((item,index)=>{
            return(
              <div className= {activeIndex === index ? `active text-sm my-4 verification_item ${item.className}`:' text-sm my-4 verification_item'}>
                <div 
                  className= ' verification_item_header flex justify-between px-4'
                  onClick={() => {
                    if(activeIndex==index){
                      setActiveIndex(-1)
                    }else{
                      setActiveIndex(index)
                    }
                  }}
                >
                  <h3 className='title' >{item.name}</h3>
                  {
                  
                    activeIndex === index ? <svg className="h-6 w-6 text-gray-400"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/>  <polyline points="6 15 12 9 18 15" /></svg>:
                    <svg className="h-6 w-6 text-gray-400"  width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">  <path stroke="none" d="M0 0h24v24H0z"/>  <polyline points="6 9 12 15 18 9" /></svg>
                  }
              
                </div>
                <div className='verification_item_content'>
                  {item.content}
                </div>
              </div> 
            )
          })
        } 
    </div>
  )
}
