import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer.js'
import Header from '../components/Header.js'
import './tutorial.css'
import Loading from '../components/Loading.js'
import Error from '../components/Error.js'
import axiosClient from '../axios.js'
import useProfile from '../profile.js'

export default function Tutorial() {
  const navigate = useNavigate()

  const { token, profile } = useProfile({ restricted: true })
  const { id } = useParams()

  const [tutorial, setTutorial] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (token === null) {
      return
    }

    ;(async () => {
      try {
        const { data } = await axiosClient.get(`/api/tutorials/${id}`)

        setTutorial(data)
      } catch (err) {
        if (err?.response?.status === 401) {
          localStorage.removeItem('token')

          navigate('/')
        } else {
          setError(err?.response?.data?.error || 'Fetching tutorial gagal.')
        }
      }
    })()
  }, [token])

  return (
    <>
      <Header profile={profile}></Header>
      <main
        style={
          tutorial === null
            ? {
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column'
              }
            : {}
        }
      >
        {tutorial === null ? (
          <>
            <Loading />
            <Error style={{ marginTop: '2em' }} message={error}></Error>
          </>
        ) : (
          <article id="tutorial-page">
            <img
              alt="Tutorial media"
              src={
                tutorial.media?.length
                  ? tutorial.media
                  : 'https://www.cams-it.com/wp-content/uploads/2015/05/default-placeholder-300x200.png'
              }
            ></img>
            <div id="content">
              <div id="overview">
                <h3>{tutorial.name}</h3>
                <div id="overview">
                  <p id="author-and-view-count">
                    @{tutorial.owner.name} · Dilihat {tutorial.views} kali
                  </p>
                  {tutorial.description?.length ? (
                    <p id="description">{tutorial.description}</p>
                  ) : null}
                </div>
              </div>
              <ol>
                <h1>Bahan yang dibutuhkan</h1>
                {tutorial.ingredients.map((ingredient, index) => (
                  <li key={`ingredient-${index}`}>
                    <div id="number">{index + 1}</div> {ingredient}
                  </li>
                ))}
              </ol>
              <ol>
                <h1>Cara membuat</h1>
                {tutorial.steps.map((step, index) => (
                  <li key={`step-${index}`}>
                    <div id="number">{index + 1}</div> {step}
                  </li>
                ))}
              </ol>
            </div>
          </article>
        )}
      </main>
      <Footer></Footer>
    </>
  )
}
