import { cn } from '@/lib/utils'
import { useQuestionsStore } from '@/store'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {setOption,setState} from '@/reduxStore/slices/questionSlice'
import { useNavigate } from 'react-router-dom'

function Options() {
  const question = useSelector((state)=>state.quizQuestion.question)
  const dispatch =  useDispatch()
  const navigate = useNavigate()
  const {
    options,
    answer,
    player: { option, status }
  } = question

 console.log(`question from option component: ${question}`)
  function checkAnswer(option: string) {
    const isCorrect: boolean = option === answer

    dispatch(setOption({option:option,status:isCorrect}))
    setTimeout(()=>{
      navigate('/categories')
    },1000)
  }

  return (
    <div className="card-options">
      {options.map((current) => (
        <button
          key={current}
          className={cn('card-option', {
            correct: status && option === current,
            wrong: !status && option === current
          })}
          disabled={!!option}
          onClick={() => checkAnswer(current)}
        >
          {current}
        </button>
      ))}
    </div>
  )
}

export default Options
