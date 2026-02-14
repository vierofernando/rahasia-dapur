import { useState } from 'react'

import Button from '../components/Button.js'
import Footer from '../components/Footer.js'
import Header from '../components/Header.js'
import Input from '../components/Input.js'
import './newtutorial.css'
import Error from '../components/Error.js'
import useProfile from '../profile.js'
import axiosClient from '../axios.js'
import { useNavigate } from 'react-router-dom'

export default function NewTutorial() {
  const { profile } = useProfile({ restricted: true })
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', description: '', media: '' })
  const [ingredients, setIngredients] = useState([''])
  const [steps, setSteps] = useState([''])

  const updateIngredient = (index, ingredient) => {
    const newIngredients = [...ingredients]
    newIngredients[index] = ingredient

    setIngredients(newIngredients)
  }

  const updateStep = (index, step) => {
    const newSteps = [...steps]
    newSteps[index] = step

    setSteps(newSteps)
  }

  const removeIngredient = index =>
    setIngredients(
      ingredients.length === 1
        ? ['']
        : ingredients.filter((_, i) => i !== index)
    )
  const removeStep = index =>
    setSteps(steps.length === 1 ? [''] : steps.filter((_, i) => i !== index))

  const [error, setError] = useState(null)

  const submit = async () => {
    try {
      await axiosClient.post('/api/tutorials', {
        name: form.name,
        description: form.description,
        media: form.media,
        ingredients,
        steps
      })

      navigate('/profile')
    } catch (err) {
      if (err?.response?.status === 401) {
        localStorage.removeItem('token')

        navigate('/')
      } else {
        setError(err?.response?.data?.error || 'Penambahan tutorial gagal.')
      }
    }
  }

  return (
    <>
      <Header profile={profile}></Header>
      <main>
        <div id="new-tutorial">
          <h1>Bagikan resep Anda</h1>
          <div id="forms">
            <form>
              <h2>Informasi umum</h2>
              <div id="data">
                <Input
                  placeholder="Judul"
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
                <Input
                  placeholder="Deskripsi"
                  onChange={e =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
                <Input
                  placeholder="Tautan gambar (opsional)"
                  onChange={e => setForm({ ...form, media: e.target.value })}
                />
              </div>
            </form>
            <form>
              <div id="addition">
                <h2>Bahan yang dibutuhkan</h2>
                <Button
                  type="button"
                  onClick={() => setIngredients([...ingredients, ''])}
                >
                  Tambah
                </Button>
              </div>
              <div id="data">
                {ingredients.map((ingredient, index) => (
                  <div key={`ingredient-${index}`} id="additive">
                    <Input
                      placeholder="Nama bahan"
                      value={ingredient}
                      onChange={e => updateIngredient(index, e.target.value)}
                    />
                    <Button
                      type="button"
                      className="danger"
                      onClick={() => removeIngredient(index)}
                    >
                      Hapus
                    </Button>
                  </div>
                ))}
              </div>
            </form>
            <form>
              <div id="addition">
                <h2>Cara membuat</h2>
                <Button type="button" onClick={() => setSteps([...steps, ''])}>
                  Tambah
                </Button>
              </div>
              <div id="data">
                {steps.map((step, index) => (
                  <div key={`step-${index}`} id="additive">
                    <Input
                      placeholder="Tahap resep"
                      value={step}
                      onChange={e => updateStep(index, e.target.value)}
                    />
                    <Button
                      type="button"
                      className="danger"
                      onClick={() => removeStep(index)}
                    >
                      Hapus
                    </Button>
                  </div>
                ))}
              </div>
            </form>
            <Button style={{ marginLeft: 'auto' }} onClick={submit}>
              Bagikan
            </Button>
          </div>
        </div>
        <Error style={{ marginBottom: '2em' }} message={error}></Error>
      </main>
      <Footer></Footer>
    </>
  )
}
