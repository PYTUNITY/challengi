import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import Skeleton from './Skeleton'
import useQuestionsStore from '@/store/questions'
import Options from './Options'
import Pagination from './Pagination'
import './question-card.scss'

function QuestionCard() { 
  const [questions, index] = useQuestionsStore((state) => [state.questions, state.index])

  if (questions.length === 0) {
    return <Skeleton />
  }
  // console.log('questions = ' + questions)
  return (
    <Card>
      <CardHeader>
        {/* <CardDescription>
          Question {index + 1} of {questions.length}
        </CardDescription> */}
        <CardTitle>{questions[index].question}</CardTitle>
      </CardHeader>
      <CardContent>
        <Options />
      </CardContent>
      {/* <CardFooter>
        <Pagination />
      </CardFooter> */}
    </Card>
  )
}

export default QuestionCard
