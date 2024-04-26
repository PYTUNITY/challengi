import { Link } from 'react-router-dom'
import { CheckCircle, Home, Layers2, XCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useModalsStore, useQuestionsStore } from '@/store'

function Summary() {
  const showModal = useModalsStore((state) => state.showModal)
  const quizResult = useQuestionsStore((state) => state.quizResult)
  const { total, correct, wrong } = quizResult()
  const correctInPercent = Math.trunc((correct / total) * 100)

  return (
    <Card className="max-w-[650px] mx-auto mt-4">
      <CardHeader className="text-center">
        <CardTitle>Congratulations !</CardTitle>
        <CardDescription>
          You answered <span className="text-green-500 font-bold">{correctInPercent}%</span> of the questions correctly
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-evenly text-center">
          <div className="flex flex-col justify-center items-center gap-1">
            <div className="flex justify-center items-center gap-1 font-bold">
              <Layers2 size={20} className="text-blue-500" />
              <p className="leading-4">{total}</p>
            </div>
            <p className="text-muted-foreground">Total</p>
          </div>

          <div className="flex flex-col justify-center items-center gap-1">
            <div className="flex justify-center items-center gap-1 font-bold">
              <CheckCircle size={20} className="text-green-500" />
              <p className="leading-4">{correct}</p>
            </div>
            <p className="text-muted-foreground">Correct</p>
          </div>

          <div className="flex flex-col justify-center items-center gap-1">
            <div className="flex justify-center items-center gap-1 font-bold">
              <XCircle size={20} className="text-red-500" />
              <p className="leading-4">{wrong}</p>
            </div>
            <p className="text-muted-foreground">Wrong</p>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex justify-center gap-4 w-full">
          <Button onClick={() => showModal('review')}>Review</Button>
          <Button>
            <Home size={16} className="mr-1" />
            <Link to="/">Home</Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

export default Summary
