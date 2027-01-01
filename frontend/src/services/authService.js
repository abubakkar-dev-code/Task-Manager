import api from '../config/api'

const login = async values => {
  const response = await api.post('/auth/login', values)
  localStorage.setItem('taskflow-token', response.data.token)
  localStorage.setItem('taskflow-user', JSON.stringify(response.data.user))
  return response.data.user
}

export default {
  login,
  register: async values => {
    const response = await api.post('/auth/register', values)
    return response.data.user
  },
}
