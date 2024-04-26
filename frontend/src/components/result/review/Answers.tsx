import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { useQuestionsStore } from '@/store'
import { cn } from '@/lib/utils'

function Answers() {
  const questions = useQuestionsStore((state) => state.questions)

  return (
    <div>
      {questions.map(({ question, options, answer, player }, i) => {
        return (
          <Card key={i} className="mb-8">
            <CardHeader>
              <CardDescription>Question {i + 1}</CardDescription>
              <CardTitle>{question}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                {options.map((option) => (
                  <div>
                    {player.option === option && <p className="text-muted-foreground">Your answer</p>}
                    <div
                      key={option}
                      className={cn(
                        'flex justify-center items-center w-full p-4 rounded-lg text-[#232323] bg-white font-bold border border-solid select-none cursor-pointer',
                        {
                          'text-green-400 bg-green-50 border-green-400': option === answer,
                          'text-red-400 bg-red-50 border-red-400': !player.status && player.option === option
                        }
                      )}
                    >
                      {option}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

export default Answers
