import * as z from 'zod'
import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCategoriesStore, useQuestionsStore } from '@/store'
import Amount from './Amount'
import Difficulty from './Difficulty'
import { FormSchema } from './schema'
import './setup.scss'

function SetupQuiz() {
  const navigate = useNavigate()
  const { category } = useParams()
  const categories = useCategoriesStore((state) => state.categories)
  const resetQuestions = useQuestionsStore((state) => state.resetQuestions)
  const setQuestions = useQuestionsStore((state) => state.setQuestions)
  const [amount, setAmount] = useState(20)

  function onClick(adjustment: number) {
    setAmount((prev) => Math.max(10, Math.min(30, prev + adjustment)))
  }

  function onSubmit(data: z.infer<typeof FormSchema>) {
    const categoryId = categories?.find(({ link }) => link === category)?.id
    const queryParams = {
      ...data,
      amount: String(amount),
      category: String(categoryId),
      type: 'multiple'
    }
    resetQuestions()
    setQuestions(queryParams)
    navigate('/game')
  }

  return (
    <>
      <Amount amount={amount} onClick={onClick} />
      <Difficulty onSubmit={onSubmit} />
    </>
  )
}

export default SetupQuiz
