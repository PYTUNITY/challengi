import { Card, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

function Loading() {
  return (
    <div>
      <h2 className="text-2xl font-bold my-4">Categories</h2>
      <div className="categories">
        {[...new Array(24)].map((_, i) => {
          return (
            <Card key={i} className="categories-card">
              <CardContent>
                <Skeleton className="w-[80px] h-[80px] rounded-full" />
              </CardContent>
              <CardFooter>
                <div className="flex flex-col gap-1">
                  <CardTitle>
                    <Skeleton className="w-[120px] h-6" />
                  </CardTitle>
                  <CardDescription>
                    <Skeleton className="w-[50px] h-4" />
                  </CardDescription>
                </div>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export default Loading
