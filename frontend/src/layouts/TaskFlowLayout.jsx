import Sidebar from '../components/Sidebar'
import TaskToolbar from '../components/TaskToolbar'
import WorkspaceHeader from '../components/WorkspaceHeader'

function TaskFlowLayout({ page, counts, onNavigate, menuOpen, onOpenMenu, onCloseMenu, adding, submitting, onToggleAdd, children }) {
  return <main className="taskflow-app">
    <Sidebar page={page} counts={counts} onNavigate={onNavigate} open={menuOpen} onClose={onCloseMenu}/>
    <section className="workspace">
      <WorkspaceHeader menuOpen={menuOpen} onOpenMenu={onOpenMenu}/>
      <div className="workspace-content">
        <TaskToolbar adding={adding} onToggleAdd={onToggleAdd} canAdd={page !== 'Completed'}/>
        {submitting && <p className="api-status" role="status">Saving task…</p>}
        {children}
      </div>
    </section>
  </main>
}

export default TaskFlowLayout
