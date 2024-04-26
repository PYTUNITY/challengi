import { Button } from '@/components/ui/button'
import { Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { useModalsStore } from '@/store'
import Answers from './Answers'

function Review() {
  const review = useModalsStore((state) => state.review)
  const setModal = useModalsStore((state) => state.setModal)

  return (
    <Drawer open={review} onOpenChange={(state) => setModal('review', state)}>
      <DrawerContent className="mx-auto max-w-[768px] max-h-[80vh] rounded-xl">
        <DrawerHeader>
          <DrawerTitle className="text-center text-2xl font-bold">Review answers</DrawerTitle>
        </DrawerHeader>
        <DrawerFooter className="px-8 overflow-y-scroll">
          <Answers />
          <DrawerClose>
            <Button>Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export default Review
