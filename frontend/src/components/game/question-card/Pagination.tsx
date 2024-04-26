import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Flag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useQuestionsStore } from '@/store'

function Pagination() {
  const [questions, index] = useQuestionsStore((state) => [state.questions, state.index])
  const previusQuestion = useQuestionsStore((state) => state.previusQuestion)
  const nextQuestion = useQuestionsStore((state) => state.nextQuestion)
  const { option } = questions[index].player

  return (
    <div className="flex justify-between gap-4 w-full">
      <Button disabled={index === 0} onClick={previusQuestion}>
        <ChevronLeft size={16} />
        Previous
      </Button>
      {questions.length === index + 1 ? (
        <Button disabled={!option}>
          <Link to="/result">Finish</Link>
          <Flag size={16} className="ml-1" />
        </Button>
      ) : (
        <Button disabled={!option} onClick={nextQuestion}>
          Next
          <ChevronRight size={16} />
        </Button>
      )}
    </div>
  )
}

export default Pagination
