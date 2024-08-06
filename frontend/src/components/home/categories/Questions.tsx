import React from 'react'
import './questionCard.scss'
import { fetchQuestions } from '@/api'
import { useNavigate } from 'react-router-dom'
import { useQuestionsStore } from '@/store'

export const Questions = ({categoryNbr}) => {
  const navigate = useNavigate();
  const setQuestions = useQuestionsStore((state) => state.setQuestions)
  const resetQuestions = useQuestionsStore((state) => state.resetQuestions)
  const fetchData=async()=>{

    // let res =  fetchQuestions({difficulty:'medium',amount:'20',category:`${categoryNbr}`,type:'multiple'})
    // res.then(result => {
    //   console.log(result)
    // }).catch(err=>{
    //   console.log(err)
    // })
    //  resetQuestions()
     setQuestions({difficulty:'medium',amount:'20',category:`${categoryNbr}`,type:'multiple'})
   navigate('/game')
  }
  return (
    <div className='question_card flex justify-center items-center' onClick={fetchData}>
     <svg className="h-20 w-20 text-blue-800"  fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>

    </div>
  )
}
