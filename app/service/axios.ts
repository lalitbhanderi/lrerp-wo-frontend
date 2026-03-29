import axios from 'axios'

const baseURL = "http://localhost:3006/api/v1"

const axiosInstance = axios.create({ baseURL })

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  const noAuthRoutes = ['/auth/sign-in', '/auth/sign-up']

  const isAuthRoute = !noAuthRoutes.some((path) =>
    config.url?.includes(path)
  )

  if (token && isAuthRoute) {
    config.headers.Authorization = `Bearer ${token}`
  }

  if (config.data instanceof FormData && false) {
    config.headers['Content-Type'] = 'multipart/form-data'
  } else {
    config.headers['Content-Type'] = 'application/json'
  }

  return config
})

export default axiosInstance
