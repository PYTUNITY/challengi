import type { QueryParams, OpentdbData, Question } from '@/types/questions'
import { arrShuffle, queryBuilder, htmlDecode } from '@/lib/utils'

async function fetchQuestions(query: QueryParams) {
  const res = await fetch(`https://opentdb.com/api.php?${queryBuilder({ ...query })}`) 
  const data = await res.json()
  const questions: Question[] = data.results.map(({ question, incorrect_answers, correct_answer }: OpentdbData) => {
    const options = arrShuffle([...incorrect_answers, correct_answer])
    return {
      question: htmlDecode(question),
      options: options.map((option) => htmlDecode(option)),
      answer: htmlDecode(correct_answer),
      player: {
        option: null,
        status: false
      }
    }
  })
  return questions
}

export default fetchQuestions
