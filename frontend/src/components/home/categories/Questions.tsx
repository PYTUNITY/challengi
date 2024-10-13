import React from 'react'
import './questionCard.scss'
import { fetchQuestions } from '@/api'
import { useNavigate } from 'react-router-dom'
import { useQuestionsStore } from '@/store'
import { useDispatch } from 'react-redux'
import {getAllQuestions} from '@/reduxStore/slices/questionSlice'
export const Questions = ({categoryNbr}) => {
  const navigate = useNavigate();
  // const setQuestions = useQuestionsStore((state) => state.setQuestions)
  // const resetQuestions = useQuestionsStore((state) => state.resetQuestions)
  const dispatch = useDispatch();
  const fetchData=async()=>{
    
    dispatch(getAllQuestions({difficulty:'medium',amount:'20',category:`${categoryNbr}`,type:'multiple'}))
    navigate('/game')
  }
  return (
    <div className='question_card flex justify-center items-center ' onClick={fetchData}>
      <svg xmlns="http://www.w3.org/2000/svg" width="30" height="45" viewBox="0 0 30 45" fill="none">
        <path d="M7.25254 12.9375C7.25254 9.42129 10.1225 6.5625 13.6525 6.5625H16.8525C20.3825 6.5625 23.2525 9.42129 23.2525 12.9375V13.2961C23.2525 15.4676 22.1425 17.4896 20.3125 18.6551L16.0925 21.3545C14.8535 22.148 13.8343 23.2387 13.1284 24.5266C12.4225 25.8145 12.0526 27.2583 12.0525 28.7256V28.865C12.0525 30.6281 13.4825 32.0525 15.2525 32.0525C17.0225 32.0525 18.4525 30.6281 18.4525 28.865V28.7256C18.4525 27.9088 18.8725 27.1518 19.5525 26.7135L23.7725 24.0141C27.4325 21.6633 29.6525 17.6291 29.6525 13.2861V12.9275C29.6525 5.88515 23.9225 0.177536 16.8525 0.177536H13.6525C6.58254 0.187497 0.852539 5.89512 0.852539 12.9375C0.852539 14.7006 2.28254 16.125 4.05254 16.125C5.82254 16.125 7.25254 14.7006 7.25254 12.9375ZM15.2525 44.8125C16.3134 44.8125 17.3308 44.3927 18.081 43.6455C18.8311 42.8983 19.2525 41.8848 19.2525 40.8281C19.2525 39.7714 18.8311 38.758 18.081 38.0107C17.3308 37.2635 16.3134 36.8438 15.2525 36.8438C14.1917 36.8438 13.1743 37.2635 12.4241 38.0107C11.674 38.758 11.2525 39.7714 11.2525 40.8281C11.2525 41.8848 11.674 42.8983 12.4241 43.6455C13.1743 44.3927 14.1917 44.8125 15.2525 44.8125Z" fill="#FEFEFE"/>
      </svg>
    </div>
  )
}
