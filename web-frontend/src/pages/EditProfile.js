import { useEffect, useState } from 'react'
import Button from '../components/Button.js'
import Footer from '../components/Footer.js'
import Header from '../components/Header.js'
import Input from '../components/Input.js'
import './editprofile.css'
import Error from '../components/Error.js'
import useProfile from '../profile.js'
import axiosClient from '../axios.js'
import { useNavigate } from 'react-router-dom'
import Loading from '../components/Loading.js'

export default function EditProfile() {
  const { profile } = useProfile({ restricted: true })
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', bio: '', image: '' })
  const [error, setError] = useState(null)

  useEffect(() => {
    if (profile !== null) {
      setForm({
        name: profile.name,
        bio: profile.bio,
        image: profile.image
      })
    }
  }, [profile])

  const onSubmit = async event => {
    event.preventDefault()

    try {
      await axiosClient.put('/api/users', form)

      navigate('/profile')
    } catch (err) {
      if (err?.response?.status === 401) {
        localStorage.removeItem('token')

        navigate('/')
      } else {
        setError(err?.response?.data?.error || 'Sunting profil gagal.')
      }
    }
  }

  return (
    <>
      <Header profile={profile}></Header>
      <main>
        {profile === null ? (
          <Loading />
        ) : (
          <>
            <div id="edit-profile">
              <h1>Sunting profil Anda</h1>
              <form onSubmit={onSubmit}>
                <div id="data">
                  <Input
                    placeholder="Nama"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                  <Input
                    placeholder="Biografi"
                    value={form.bio}
                    onChange={e => setForm({ ...form, bio: e.target.value })}
                  />
                  <Input
                    placeholder="Tautan gambar profil (opsional)"
                    value={form.image}
                    onChange={e => setForm({ ...form, image: e.target.value })}
                  />
                </div>
                <Button type="submit">Sunting</Button>
              </form>
            </div>
            <Error style={{ marginTop: '2em' }} message={error}></Error>
          </>
        )}
      </main>
      <Footer></Footer>
    </>
  )
}
