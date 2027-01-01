import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(8, 'Use at least 8 characters.'),
})

export const registerSchema = loginSchema.extend({
  name: z.string().trim().min(2, 'Enter your name.'),
  password: z.string().min(8, 'Use at least 8 characters.'),
  confirmPassword: z.string().min(1, 'Confirm your password.'),
}).refine(values => values.password === values.confirmPassword, {
  path: ['confirmPassword'],
  message: 'Passwords do not match.',
})

export const makeZodResolver = schema => async values => {
  const result = schema.safeParse(values)
  if (result.success) return { values: result.data, errors: {} }

  const errors = {}
  for (const issue of result.error.issues) {
    const field = issue.path.join('.')
    if (field && !errors[field]) errors[field] = { type: 'zod', message: issue.message }
  }
  return { values: {}, errors }
}
