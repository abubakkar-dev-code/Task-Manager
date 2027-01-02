import api from '../config/api'

const login = async values => {
  const response = await api.post('/auth/login', values)
  const data = response.data?.data
  if (!data?.token || !data.user) {
    throw new Error('The server returned an invalid login response.')
  }

  const user = {
    _id: data.user._id,
    name: data.user.name,
    email: data.user.email,
  }
  localStorage.setItem('taskflow-token', data.token)
  localStorage.setItem('taskflow-user', JSON.stringify(user))
  return user
}

export default {
  login,
  register: async values => {
    const { name, email, password } = values
    const response = await api.post('/auth/register', { name, email, password })
    return response.data.data
  },
}
