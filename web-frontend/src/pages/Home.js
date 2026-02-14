import axiosClient from '../axios.js'
import Footer from '../components/Footer.js'
import Header from '../components/Header.js'
import Loading from '../components/Loading.js'
import Tutorial from '../components/Tutorial.js'
import TutorialList from '../components/TutorialList.js'
import Error from '../components/Error.js'
import useProfile from '../profile.js'
import './home.css'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  const { token, profile } = useProfile({ restricted: true })

  const [trending, setTrending] = useState([])
  const [newest, setNewest] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (token === null) {
      return
    }

    ;(async () => {
      try {
        const { data } = await axiosClient.get('/api/tutorials?trending=true')

        setTrending(data)
      } catch (err) {
        if (err?.response?.status === 401) {
          localStorage.removeItem('token')

          navigate('/')
        } else {
          setError(
            err?.response?.data?.error || 'Fetching tutorial trending gagal.'
          )
        }
        return
      }

      try {
        const { data } = await axiosClient.get('/api/tutorials')

        setNewest(data)
      } catch (err) {
        if (err?.response?.status === 401) {
          localStorage.removeItem('token')

          navigate('/')
        } else {
          setError(
            err?.response?.data?.error || 'Fetching tutorial terbaru gagal.'
          )
        }
        return
      }

      setLoading(false)
    })()
  }, [token])

  return (
    <>
      <Header profile={profile}></Header>
      <main>
        {loading ? (
          <>
            <Loading />
            <Error style={{ marginTop: '2em' }} message={error}></Error>
          </>
        ) : (
          <>
            <div id="filtered">
              <h1>Trending</h1>
              <TutorialList>
                {trending.map(tutorial => (
                  <Tutorial
                    id={tutorial._id}
                    key={`trending-${tutorial._id}`}
                    customKey={`trending-${tutorial._id}`}
                    title={tutorial.name}
                    description={tutorial.description}
                    media={tutorial.media}
                    author={tutorial.owner.name}
                    views={tutorial.views}
                  ></Tutorial>
                ))}
              </TutorialList>
            </div>
            <div id="filtered">
              <h1>Terbaru</h1>
              <TutorialList>
                {newest.map(tutorial => (
                  <Tutorial
                    id={tutorial._id}
                    key={`newest-${tutorial._id}`}
                    customKey={`newest-${tutorial._id}`}
                    title={tutorial.name}
                    description={tutorial.description}
                    media={tutorial.media}
                    author={tutorial.owner.name}
                    views={tutorial.views}
                  ></Tutorial>
                ))}
              </TutorialList>
            </div>
          </>
        )}
      </main>
      <Footer></Footer>
    </>
  )
}
