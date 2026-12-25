import Icon from './Icon'

function WorkspaceHeader({ menuOpen, onOpenMenu }) {
  return <header className="workspace-header">
    <button type="button" className="mobile-menu" aria-label="Open navigation" aria-expanded={menuOpen} onClick={onOpenMenu}><Icon name="menu" size={20}/></button>
    <span className="workspace-date">25/12/2026, 17:53</span>
    <span className="workspace-title">TaskFlow</span>
    <span className="header-spacer"/>
  </header>
}

export default WorkspaceHeader
