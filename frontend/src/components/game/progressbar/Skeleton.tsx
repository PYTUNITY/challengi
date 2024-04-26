import { Skeleton } from '@/components/ui/skeleton'

function Loading() {
  return (
    <div className="progressbar">
      {[...new Array(10)].map((_, i) => (
        <Skeleton key={i} className="w-4 h-4 rounded-full" />
      ))}
    </div>
  )
}

export default Loading
