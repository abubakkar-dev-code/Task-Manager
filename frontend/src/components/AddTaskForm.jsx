import { useForm } from 'react-hook-form'
import { taskFormResolver } from '../config/taskSchema'

function AddTaskForm({ onSubmit, submitting }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: taskFormResolver,
    mode: 'onChange',
    defaultValues: { taskName: '', deadLine: '', priority: 'medium', list: 'Work' },
  })

  const validateAndSubmit = values => onSubmit({ ...values, deadLine: values.deadLine || null })

  return <form className="quick-add" aria-label="Add task form" onSubmit={handleSubmit(validateAndSubmit)}>
    <div className="quick-title-wrap">
      <input className={`quick-title ${errors.taskName ? 'field-invalid' : ''}`} placeholder="What needs doing?" aria-label="What needs doing?" aria-invalid={Boolean(errors.taskName)} {...register('taskName')} />
      {errors.taskName && <span className="field-error">{errors.taskName.message}</span>}
    </div>
    <div className="quick-controls">
      <label className="date-control"><input aria-label="Due date" type="date" {...register('deadLine')}/></label>
      <select aria-label="Priority" {...register('priority')}><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select>
      <select aria-label="List" {...register('list')}><option value="Work">Work</option><option value="Personal">Personal</option><option value="Errands">Errands</option><option value="Reading list">Reading list</option></select>
      <button type="submit" className="save-task" disabled={submitting}>{submitting ? 'Saving…' : 'Save task'}</button>
    </div>
  </form>
}

export default AddTaskForm
