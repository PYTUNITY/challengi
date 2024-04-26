import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  amount: number
  onClick: (adjustment: number) => void
}

function Amount({ amount, onClick }: Props) {
  return (
    <div className="setup-amount">
      <div className="flex items-center justify-center space-x-2">
        <Button
          variant="outline"
          size="icon"
          className="w-12 h-12 shrink-0 rounded-full"
          onClick={() => onClick(-5)}
          disabled={amount <= 10}
        >
          <Minus size={16} />
          <span className="sr-only">Decrease</span>
        </Button>
        <div className="flex-1 text-center">
          <div className="text-7xl font-bold tracking-tighter">{amount}</div>
          <div className="text-[0.70rem] uppercase text-muted-foreground">Questions</div>
        </div>
        <Button
          variant="outline"
          size="icon"
          className="w-12 h-12 shrink-0 rounded-full"
          onClick={() => onClick(5)}
          disabled={amount >= 30}
        >
          <Plus size={16} />
          <span className="sr-only">Increase</span>
        </Button>
      </div>
    </div>
  )
}

export default Amount
