import Icon from './Icon'

function TaskToolbar({ adding, onToggleAdd, canAdd }) {
  return <div className="toolbar">
    <input className="search-input" placeholder="Search tasks" aria-label="Search tasks"/>
    {canAdd && <button type="button" className="add-task-button" aria-expanded={adding} onClick={onToggleAdd}>
      <Icon name={adding ? 'close' : 'plus'} size={15}/>{adding ? 'Close' : 'Add task'}
    </button>}
  </div>
}

export default TaskToolbar
