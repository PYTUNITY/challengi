import * as z from 'zod'

export const FormSchema = z.object({
  // amount: z.string().min(1, { message: 'Amount must be at least 1 characters.' }),
  difficulty: z.enum(['easy', 'medium', 'hard'], { required_error: 'You need to select a difficulty type.' })
  // type: z.string().min(1, { message: 'type must be at least 1 characters.' })
})
