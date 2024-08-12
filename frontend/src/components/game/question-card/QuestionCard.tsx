import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import Skeleton from './Skeleton'
import useQuestionsStore from '@/store/questions'
import Options from './Options'
import Pagination from './Pagination'
import './question-card.scss'
import { useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
function QuestionCard() { 
  const [seconds, setSeconds] = useState(20)
  const [width,setWidth] = useState(100)
  const questions = useSelector((state)=>state.quizQuestion.questions)
  const question = useSelector((state)=>state.quizQuestion.question)
  const navigate = useNavigate()

  console.log(questions)
  if (questions.length === 0) {
    return <Skeleton />
  }
  const [timeRemaining, setTimeRemaining] = useState(20);

  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTimeRemaining((prevTime) => {
        if (prevTime === 0) {
          clearInterval(timerInterval);
         
          console.log('Countdown complete!');
          return 0;
        } else {
          setWidth((prevTime/20)*100)
          return prevTime - 1;
        }
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [])
  console.log(width)
  useEffect(()=>{
    if(timeRemaining == 0){
      setTimeout(()=>{
        navigate('/')
      },100)
    }
  })
  return (
    <Card>
      <CardHeader>
        <CardDescription>
          <p className='mb-4 countdown_timer' style={{width:`${width}%`,height:'5px',backgroundColor:'rgba(33, 99, 200, 0.8509803922)',transition: 'all 0.5s'}}></p>
        </CardDescription>
        <CardTitle>{question.question}</CardTitle>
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
