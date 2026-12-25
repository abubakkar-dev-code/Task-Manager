import { navigation, taskListNames } from '../config/taskData'
import Icon from './Icon'

function Sidebar({ page, onNavigate, open, onClose, counts }) {
  return <>
    {open && <button type="button" className="sidebar-scrim" aria-label="Close navigation" onClick={onClose}/>}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand"><span className="brand-check"><Icon name="check" size={14}/></span><span>TaskFlow</span><button className="drawer-close" type="button" aria-label="Close navigation" onClick={onClose}><Icon name="close" size={18}/></button></div>
      <nav className="sidebar-nav" aria-label="Task lists">
        <div className="nav-primary">{navigation.map(item => <button aria-current={page === item.label ? 'page' : undefined} className={`nav-item ${page === item.label ? 'selected' : ''}`} type="button" key={item.label} onClick={() => onNavigate(item.label)}><Icon name={item.icon}/><span>{item.label}</span><span className="nav-count">{counts[item.label] ?? 0}</span></button>)}</div>
        <div className="nav-lists"><p>Lists</p>{taskListNames.map(label => <button aria-current={page === label ? 'page' : undefined} type="button" className={`nav-item list-nav-item ${page === label ? 'selected' : ''}`} key={label} onClick={() => onNavigate(label)}><span>{label}</span><span className="nav-count">{counts.lists[label] ?? 0}</span></button>)}</div>
      </nav>
      <div className="sidebar-foot"><span className="foot-dot"/>My workspace</div>
    </aside>
  </>
}

export default Sidebar
