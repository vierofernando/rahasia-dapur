import Constants from 'expo-constants'
import { Platform } from 'react-native'
import axios from 'axios'

let API_BASE_URL = `http://localhost:${Constants.expoConfig?.extra?.apiPort || 8080}`

if (Platform.OS === 'android') {
  API_BASE_URL = API_BASE_URL.replace('localhost', '10.0.2.2')
}

let token: string | null = null

export function setToken(newToken: string) {
  token = newToken
}

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
})

axiosClient.interceptors.request.use(
  config => {
    if (token !== null) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  error => Promise.reject(error)
)

export default axiosClient
