import api from "../config/api"

const getAllTask = async (params = {}) => {
    const response = await api.get("/task", { params })
    return response.data.data
}

const createTask = async (data) => {
    const response = await api.post('/task', data)
    return response.data.data
}

const completeTask = async (id) => {
    const response = await api.patch(`/task/${id}/complete`)
    return response.data.data
}

export default { getAllTask, createTask, completeTask }
