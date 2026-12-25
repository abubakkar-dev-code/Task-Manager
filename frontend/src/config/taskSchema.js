import { z } from 'zod'

export const taskSchema = z.object({
  taskName: z.string().trim().min(1, 'Enter a task name.'),
  deadLine: z.string().refine(value => value === '' || !Number.isNaN(Date.parse(value)), 'Choose a valid due date.'),
  priority: z.enum(['low', 'medium', 'high'], { error: 'Choose a priority.' }),
  list: z.enum(['Work', 'Personal', 'Errands', 'Reading list'], { error: 'Choose a list.' }),
})

export const taskFormResolver = async values => {
  const result = taskSchema.safeParse(values)
  if (result.success) return { values: result.data, errors: {} }

  const errors = {}
  for (const issue of result.error.issues) {
    const field = issue.path.join('.')
    if (field && !errors[field]) errors[field] = { type: 'zod', message: issue.message }
  }
  return { values: {}, errors }
}
