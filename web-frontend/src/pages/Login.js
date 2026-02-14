import { useState } from 'react'
import Button from '../components/Button.js'
import Footer from '../components/Footer.js'
import Header from '../components/Header.js'
import Input from '../components/Input.js'
import './login.css'
import Error from '../components/Error.js'
import axiosClient from '../axios.js'
import { useNavigate } from 'react-router-dom'
import useProfile from '../profile.js'

export default function Login() {
  const { profile } = useProfile({ restricted: false })
  const navigate = useNavigate()

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState(null)

  const onSubmit = async event => {
    event.preventDefault()

    try {
      const { data } = await axiosClient.post('/api/users/login', form)

      localStorage.setItem('token', data.token)

      navigate('/home')
    } catch (err) {
      setError(err?.response?.data?.error || 'Login gagal.')
    }
  }

  return (
    <>
      <Header profile={profile}></Header>
      <main>
        <div id="login">
          <h1>Masuk</h1>
          <form onSubmit={onSubmit}>
            <div id="data">
              <Input
                placeholder="Alamat e-mail"
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
              <Input
                placeholder="Password"
                type="password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <div id="directs">
              <div id="other">
                <p>
                  Belum punya akun? <a href="/signup">Daftar.</a>
                </p>
              </div>
              <Button type="submit">Masuk</Button>
            </div>
          </form>
        </div>
        <Error style={{ marginTop: '2em' }} message={error}></Error>
      </main>
      <Footer></Footer>
    </>
  )
}
