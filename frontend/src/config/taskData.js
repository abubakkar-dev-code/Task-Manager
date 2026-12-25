export const navigation = [
  { label: 'Today', icon: 'sun' },
  { label: 'Upcoming', icon: 'calendar' },
  { label: 'All tasks', icon: 'list' },
  { label: 'Completed', icon: 'complete' },
]

export const taskListNames = ['Work', 'Personal', 'Errands', 'Reading list']

function sampleDeadline(dayOffset) {
  const date = new Date()
  date.setDate(date.getDate() + dayOffset)
  date.setHours(12, 0, 0, 0)
  return date.toISOString()
}

export const sampleTasks = [
  { _id: 'sample-overdue', taskName: 'Send November invoice to Meridian', deadLine: sampleDeadline(-1), priority: 'high', list: 'Work' },
  { _id: 'sample-review', taskName: 'Review the auth flow pull request', deadLine: sampleDeadline(0), priority: 'high', list: 'Work' },
  { _id: 'sample-insurance', taskName: 'Renew car insurance', deadLine: sampleDeadline(0), priority: 'high', list: 'Personal' },
  { _id: 'sample-groceries', taskName: 'Groceries: oats, coffee, spinach, eggs', deadLine: sampleDeadline(0), priority: 'low', list: 'Errands' },
  { _id: 'sample-planning', taskName: 'Prepare notes for planning session', deadLine: sampleDeadline(1), priority: 'medium', list: 'Work' },
  { _id: 'sample-parcel', taskName: 'Pick up the parcel from the post office', deadLine: sampleDeadline(2), priority: 'low', list: 'Errands' },
  { _id: 'sample-checkup', taskName: 'Book annual check-up', deadLine: sampleDeadline(4), priority: 'medium', list: 'Personal' },
  { _id: 'sample-reading', taskName: 'Read chapter five', deadLine: sampleDeadline(5), priority: 'low', list: 'Reading list' },
]

export const sampleCompletedTasks = [
  { _id: 'sample-completed-brief', taskName: 'Send the project brief to Maya', deadLine: sampleDeadline(-1), priority: 'medium', list: 'Work', isCompleted: true },
  { _id: 'sample-completed-plants', taskName: 'Water the plants', deadLine: sampleDeadline(-2), priority: 'low', list: 'Personal', isCompleted: true },
]

function dateOnly(value) {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.valueOf())) return null
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function todayOnly() {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

export function isUpcoming(task) {
  const dueDate = dateOnly(task.deadLine)
  return Boolean(dueDate && dueDate > todayOnly())
}

export function formatTask(task) {
  const dueDate = dateOnly(task.deadLine)
  const priority = task.priority || 'medium'
  return {
    ...task,
    id: task._id,
    title: task.taskName,
    date: dueDate ? new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short' }).format(dueDate) : 'No due date',
    priority: `${priority[0].toUpperCase()}${priority.slice(1)} priority`,
    list: task.list || 'Work',
    overdue: Boolean(dueDate && dueDate < todayOnly()),
  }
}

export function getPageContent(page, activeTasks, completedTasks) {
  const formattedActive = activeTasks.map(formatTask)
  const formattedCompleted = completedTasks.map(formatTask)
  const dueSoon = formattedActive.filter(task => !isUpcoming(task))
  const future = formattedActive.filter(isUpcoming)

  if (page === 'Today') {
    const overdueTasks = dueSoon.filter(task => task.overdue)
    const currentTasks = dueSoon.filter(task => !task.overdue)
    const sections = []
    if (overdueTasks.length) sections.push({ title: 'Overdue', tone: 'overdue', tasks: overdueTasks })
    if (currentTasks.length) sections.push({ title: 'Today', tasks: currentTasks })
    return { heading: 'Today', subheading: `${dueSoon.length} tasks`, sections }
  }
  if (page === 'Upcoming') return { heading: 'Upcoming', subheading: `${future.length} tasks scheduled`, sections: [{ title: 'Next up', tasks: future }] }
  if (page === 'Completed') return { heading: 'Completed', subheading: `${formattedCompleted.length} tasks finished`, sections: [{ title: 'Recently completed', tasks: formattedCompleted }] }
  if (page === 'All tasks') {
    const overdueTasks = formattedActive.filter(task => task.overdue)
    const currentTasks = dueSoon.filter(task => !task.overdue)
    const sections = []
    if (overdueTasks.length) sections.push({ title: 'Overdue', tone: 'overdue', tasks: overdueTasks })
    if (currentTasks.length) sections.push({ title: 'Today', tasks: currentTasks })
    if (future.length) sections.push({ title: 'Coming up', tasks: future })
    return { heading: 'All tasks', subheading: `${formattedActive.length} open tasks`, sections }
  }

  const selected = formattedActive.filter(task => task.list === page)
  return { heading: page, subheading: `${selected.length} tasks in this list`, sections: [{ title: page, tasks: selected }] }
}

export function getSidebarCounts(activeTasks, completedTasks) {
  const dueSoonCount = activeTasks.filter(task => !isUpcoming(task)).length
  const listCounts = Object.fromEntries(taskListNames.map(name => [name, activeTasks.filter(task => (task.list || 'Work') === name).length]))
  return {
    Today: dueSoonCount,
    Upcoming: activeTasks.filter(isUpcoming).length,
    'All tasks': activeTasks.length,
    Completed: completedTasks.length,
    lists: listCounts,
  }
}
