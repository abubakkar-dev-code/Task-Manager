import Icon from './Icon'

function TaskItem({ task, onComplete, completed }) {
  return <article className="task-item">
    {completed
      ? <span className="task-circle task-circle-static" role="img" aria-label="Completed"><Icon name="check" size={11}/></span>
      : <button className={`task-circle ${task.overdue ? 'task-overdue' : ''} ${task.quiet ? 'task-quiet' : ''}`} type="button" aria-label={`Mark ${task.title} complete`} onClick={() => onComplete(task.id)}/>
    }
    <div className="task-copy"><h3>{task.title}</h3><p>{task.date}, {task.priority}, {task.list}</p></div>
  </article>
}

export default TaskItem
