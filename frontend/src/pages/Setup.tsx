import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import SetupQuiz from '@/components/setup/SetupQuiz'

function Setup() {
  return (
    <Card className="max-w-[650px] mx-auto mt-4">
      <CardHeader>
        <CardTitle>Setup Quiz</CardTitle>
      </CardHeader>
      <CardContent>
        <SetupQuiz />
      </CardContent>
    </Card>
  )
}

export default Setup
