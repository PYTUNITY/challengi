import React from 'react'
import { useSelector } from 'react-redux'

export const QuestionList = () => {
    
  return (
    
    <div className='question_card flex justify-center items-center' style={{boxShadow: '1px 1px 10px rgba(0, 0, 0, 0.3)' , cursor: 'pointer'}}>
        <svg className="h-20 w-20 text-blue-800"  fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
    </div>
    
  )
}
