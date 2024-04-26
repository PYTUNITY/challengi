import Skeleton from './Skeleton'
import { cn } from '@/lib/utils'
import { useQuestionsStore } from '@/store'
import './progressbar.scss'

function Progressbar() {
  const questions = useQuestionsStore((state) => state.questions)
  const [position, index] = useQuestionsStore((state) => [state.position, state.index])

  if (questions.length === 0) {
    return <Skeleton />
  }

  return (
    <div className="progressbar">
      {questions.map(({ player: { option, status } }, i) => (
        <div
          key={i}
          className={cn('progressbar-dot', {
            correct: !!option && status,
            wrong: !!option && !status,
            current: i === position,
            active: i === index
          })}
        />
      ))}
    </div>
  )
}

export default Progressbar
