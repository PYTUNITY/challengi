import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

function Loading() {
  return (
    <Card>
      <CardHeader>
        <CardDescription>
          <Skeleton className="w-[110px] h-4" />
        </CardDescription>
        <CardTitle className="space-y-2">
          <Skeleton className="w-full h-8" />
          <Skeleton className="w-[70%] h-8" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 px-12 mt-4">
        <Skeleton className="w-full h-14" />
        <Skeleton className="w-full h-14" />
        <Skeleton className="w-full h-14" />
        <Skeleton className="w-full h-14" />
      </CardContent>
      <CardFooter className="flex flex-row justify-between w-full mt-4">
        <Skeleton className="w-[100px] h-10" />
        <Skeleton className="w-[100px] h-10" />
      </CardFooter>
    </Card>
  )
}

export default Loading
