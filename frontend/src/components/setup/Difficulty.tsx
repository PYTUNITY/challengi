import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import SubmitButton from './SubmitButton'
import { FormSchema } from './schema'

import GoofyIcon from '@/assets/images/setup/goofy.svg'
import HappyIcon from '@/assets/images/setup/happy.svg'
import NerdIcon from '@/assets/images/setup/nerd.svg'

interface Props {
  onSubmit: (data: z.infer<typeof FormSchema>) => void
}

function Difficulty({ onSubmit }: Props) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      difficulty: 'medium'
    }
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 mt-10">
        <FormField
          control={form.control}
          name="difficulty"
          render={({ field }) => (
            <FormItem>
              <div className="flex justify-center p-2">
                <FormLabel className="text-center text-2xl font-bold">Difficulty</FormLabel>
              </div>
              <FormControl>
                <RadioGroup
                  defaultValue={field.value}
                  onValueChange={field.onChange}
                  className="grid grid-cols-3 gap-4 mt-4"
                >
                  <div>
                    <RadioGroupItem value="easy" id="easy" className="peer sr-only" />
                    <Label
                      htmlFor="easy"
                      className="flex flex-col items-center justify-between gap-2 max-h-[35vw] text-xl font-bold rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary peer-data-[state=checked]:bg-[#fdf7ee] [&:has([data-state=checked])]:bg-[#fdf7ee] dark:peer-data-[state=checked]:text-background cursor-pointer"
                    >
                      <img src={GoofyIcon} alt="goofy face emoji image" className="w-28 h-28" />
                      Easy
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="medium" id="medium" className="peer sr-only" />
                    <Label
                      htmlFor="medium"
                      className="flex flex-col items-center justify-between gap-2 max-h-[35vw] text-xl font-bold rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary peer-data-[state=checked]:bg-[#fdf7ee] [&:has([data-state=checked])]:bg-[#fdf7ee] dark:peer-data-[state=checked]:text-background cursor-pointer"
                    >
                      <img src={HappyIcon} alt="happy face emoji image" className="w-28 h-28" />
                      Medium
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="hard" id="hard" className="peer sr-only" />
                    <Label
                      htmlFor="hard"
                      className="flex flex-col items-center justify-between gap-2 max-h-[35vw] text-xl font-bold rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary peer-data-[state=checked]:bg-[#fdf7ee] [&:has([data-state=checked])]:bg-[#fdf7ee] dark:peer-data-[state=checked]:text-background cursor-pointer"
                    >
                      <img src={NerdIcon} alt="nerd face emoji image" className="w-28 h-28" />
                      Hard
                    </Label>
                  </div>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-center">
          <SubmitButton />
        </div>
      </form>
    </Form>
  )
}

export default Difficulty
