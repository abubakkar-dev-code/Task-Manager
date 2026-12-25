import TaskItem from './TaskItem'

function TaskSections({ sections, onComplete, completed = false }) {
  return sections.map(section => <section className={`task-section ${section.tone || ''}`} key={section.title}>
    <h2>{section.title}</h2>
    {section.tasks.map(task => <TaskItem task={task} onComplete={onComplete} completed={completed} key={task.id}/>) }
  </section>)
}

export default TaskSections
