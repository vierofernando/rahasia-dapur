import { useState } from 'react'
import Button from '../components/Button.js'
import Footer from '../components/Footer.js'
import Header from '../components/Header.js'
import Input from '../components/Input.js'
import './signup.css'
import Error from '../components/Error.js'
import { useNavigate } from 'react-router-dom'
import axiosClient from '../axios.js'
import useProfile from '../profile.js'

export default function Signup() {
  const { profile } = useProfile({ restricted: false })
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState(null)

  const onSubmit = async event => {
    event.preventDefault()

    try {
      await axiosClient.post('/api/users/signup', form)

      navigate('/login')
    } catch (err) {
      setError(err?.response?.data?.error || 'Pendaftaran gagal.')
    }
  }

  return (
    <>
      <Header profile={profile}></Header>
      <main>
        <div id="signup">
          <h1>Daftar</h1>
          <form onSubmit={onSubmit}>
            <div id="data">
              <Input
                placeholder="Nama"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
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
                  Sudah punya akun? <a href="/login">Masuk.</a>
                </p>
              </div>
              <Button type="submit">Daftar</Button>
            </div>
          </form>
        </div>
        <Error style={{ marginTop: '2em' }} message={error}></Error>
      </main>
      <Footer></Footer>
    </>
  )
}
