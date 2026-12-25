import { useEffect, useState } from 'react'
import AddTaskForm from '../components/AddTaskForm'
import TaskSections from '../components/TaskSections'
import { getPageContent, getSidebarCounts, sampleCompletedTasks, sampleTasks } from '../config/taskData'
import taskService from '../services/taskService'
import TaskFlowLayout from '../layouts/TaskFlowLayout'

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || error.message || fallback
}

function TaskFlowPage() {
  const [page, setPage] = useState('Today')
  const [adding, setAdding] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTasks, setActiveTasks] = useState([])
  const [completedTasks, setCompletedTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [sampleNotice, setSampleNotice] = useState('')

  useEffect(() => {
    let current = true
    Promise.all([
      taskService.getAllTask({ status: 'active' }),
      taskService.getAllTask({ status: 'completed' }),
    ]).then(([active, completed]) => {
      if (!current) return
      if (active.length === 0 && completed.length === 0) {
        setActiveTasks(sampleTasks)
        setCompletedTasks(sampleCompletedTasks)
        setSampleNotice('No tasks came from the server. Showing sample tasks.')
      } else {
        setActiveTasks(active)
        setCompletedTasks(completed)
      }
      setError('')
    }).catch(() => {
      if (!current) return
      setActiveTasks(sampleTasks)
      setCompletedTasks(sampleCompletedTasks)
      setSampleNotice('The server is unavailable. Showing sample tasks.')
    }).finally(() => {
      if (current) setLoading(false)
    })
    return () => { current = false }
  }, [])

  const content = getPageContent(page, activeTasks, completedTasks)
  const counts = getSidebarCounts(activeTasks, completedTasks)

  const navigate = nextPage => {
    setPage(nextPage)
    setAdding(false)
    setMenuOpen(false)
  }

  const handleCreateTask = async values => {
    setSubmitting(true)
    setError('')
    try {
      const createdTask = await taskService.createTask(values)
      if (sampleNotice) {
        setActiveTasks([createdTask])
        setCompletedTasks([])
        setSampleNotice('')
      } else {
        setActiveTasks(current => [createdTask, ...current])
      }
      setAdding(false)
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not save this task.'))
    } finally {
      setSubmitting(false)
    }
  }

  const handleCompleteTask = async id => {
    setError('')
    try {
      const completedTask = await taskService.completeTask(id)
      setActiveTasks(current => current.filter(task => task._id !== id))
      setCompletedTasks(current => [completedTask, ...current])
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not update this task.'))
    }
  }

  const pageHasTasks = content.sections.some(section => section.tasks.length > 0)

  return <TaskFlowLayout
    page={page}
    counts={counts}
    onNavigate={navigate}
    menuOpen={menuOpen}
    onOpenMenu={() => setMenuOpen(true)}
    onCloseMenu={() => setMenuOpen(false)}
    adding={adding}
    submitting={submitting}
    onToggleAdd={() => setAdding(value => !value)}
  >
    <div className="list-heading"><h1>{content.heading}</h1><p>{content.subheading}</p></div>
    {sampleNotice && <p className="sample-notice" role="status">{sampleNotice}</p>}
    {error && <p className="api-error" role="alert">{error}</p>}
    {adding && <AddTaskForm onSubmit={handleCreateTask} submitting={submitting}/>}
    {loading ? <p className="api-status" role="status">Loading tasks…</p> : pageHasTasks ? <TaskSections sections={content.sections} onComplete={handleCompleteTask} completed={page === 'Completed'}/> : <p className="empty-state">{page === 'Completed' ? 'No completed tasks yet.' : 'No tasks here yet.'}</p>}
  </TaskFlowLayout>
}

export default TaskFlowPage
