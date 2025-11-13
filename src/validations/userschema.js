import { z } from 'zod'

export const userSchema = z.object({
  firstName: z.string().min(2, 'First Name cannot be empty'),
  lastName: z.string().min(2, 'Last Name cannot be empty'),
  email: z.string().email('Looks like this is not an email'),
  password: z.string().min(6, 'Password must be at least 6 characters')
})
