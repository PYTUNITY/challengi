import { cn } from '@/lib/utils'
import { useQuestionsStore } from '@/store'

function Options() {
  const [questions, index] = useQuestionsStore((state) => [state.questions, state.index])
  const setOption = useQuestionsStore((state) => state.setOption)
  const {
    options,
    answer,
    player: { option, status }
  } = questions[index]

  function checkAnswer(option: string) {
    const isCorrect: boolean = option === answer
    setOption(option, isCorrect)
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
