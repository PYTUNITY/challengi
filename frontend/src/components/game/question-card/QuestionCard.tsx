import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import Skeleton from './Skeleton'
import useQuestionsStore from '@/store/questions'
import Options from './Options'
import Pagination from './Pagination'
import './question-card.scss'
import { useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTimer } from 'react-timer-hook';
function QuestionCard() { 
  const expiryTimestamp = new Date();
  expiryTimestamp.setSeconds(expiryTimestamp.getSeconds() + 20);

  const { seconds } = useTimer({
    expiryTimestamp,
    onExpire: () => {
      console.log('Timer expired');
      navigate('/'); // Redirects to the home page when the timer expires
    },
  });
  console.log(seconds)
  // const [seconds, setSeconds] = useState(20)
  const [width,setWidth] = useState(100)
  const questions = useSelector((state)=>state.quizQuestion.questions)
  const question = useSelector((state)=>state.quizQuestion.question)
  const loading = useSelector((state)=>state.quizQuestion.loading)

  const navigate = useNavigate()

  // console.log(questions)
  if (questions.length === 0) {
    return <Skeleton />
  }
  
  return (
    <div>
      {loading?<p>loading...</p>:<Card>
      <CardHeader>
        <CardDescription>
          <p className='mb-4 countdown_timer' style={{width:`${(seconds/20)*100}%`,height:'5px',backgroundColor:'rgba(33, 99, 200, 0.8509803922)',transition: 'all 0.5s'}}></p>
        </CardDescription>
        <CardTitle>{question.question}</CardTitle>
      </CardHeader>
      <CardContent>
        <Options />
      </CardContent>
      {/* <CardFooter>
        <Pagination />
      </CardFooter> */}
    </Card>}
    </div>
  )
}

export default QuestionCard
