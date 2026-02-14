import { useState, useEffect } from 'react'
import axiosClient from './axios.js'
import { useNavigate } from 'react-router-dom'

export default function useProfile({ restricted }) {
  const navigate = useNavigate()

  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    const storageHandler = () => setToken(localStorage.getItem('token'))

    window.addEventListener('storage', storageHandler)

    return () => window.removeEventListener('storage', storageHandler)
  }, [])

  useEffect(() => {
    ;(async () => {
      if (!token) {
        if (restricted) {
          navigate('/')
        } else {
          setProfile(null)
        }

        return
      }

      try {
        const { data } = await axiosClient.get('/api/users/me')

        if (!restricted) {
          navigate('/home')
        } else {
          setProfile(data)
        }
      } catch (err) {
        if (err?.response?.status === 401) {
          localStorage.removeItem('token')

          navigate('/')
        } else if (restricted) {
          navigate('/login')
        } else {
          setProfile(null)
        }
      }
    })()
  }, [token])

  return { token, profile }
}
