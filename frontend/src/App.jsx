import TaskFlowPage from './pages/TaskFlowPage'
import AuthPage from './pages/AuthPage'
import './styles/taskflow.css'
import './styles/auth.css'

function App() {
  const route = window.location.pathname.replace(/\/$/, '')
  const signedIn = Boolean(localStorage.getItem('taskflow-token') && localStorage.getItem('taskflow-user'))
  if (route === '/register') return <AuthPage mode="register" />
  if (route === '/login') return signedIn ? <TaskFlowPage /> : <AuthPage mode="login" />
  if (!signedIn) return <AuthPage mode="login" />
  return <TaskFlowPage />
}

export default App
