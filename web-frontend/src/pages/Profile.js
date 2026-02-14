import Button from '../components/Button.js'
import Footer from '../components/Footer.js'
import Header from '../components/Header.js'
import Tutorial from '../components/Tutorial.js'
import TutorialList from '../components/TutorialList.js'
import useProfile from '../profile.js'
import './profile.css'
import Loading from '../components/Loading.js'
import { useNavigate } from 'react-router-dom'
import axiosClient from '../axios.js'

export default function Profile() {
  const { profile } = useProfile({ restricted: true })
  const navigate = useNavigate()

  return (
    <>
      <Header profile={profile}></Header>
      <main>
        {profile === null ? (
          <Loading />
        ) : (
          <>
            <div id="profile">
              <div id="overview">
                <img
                  alt="Profile avatar"
                  src={
                    profile.image?.length
                      ? profile.image
                      : 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg'
                  }
                ></img>
                <div id="info">
                  <h1>@{profile.name}</h1>
                  {profile.bio?.length ? <p>{profile.bio}</p> : null}
                </div>
              </div>
              <div id="controls">
                <Button onClick={() => navigate('/profile/edit')}>
                  Sunting profil
                </Button>
                <Button
                  onClick={() => {
                    localStorage.removeItem('token')

                    navigate('/')
                  }}
                >
                  Keluar
                </Button>
                <Button
                  className="danger"
                  onClick={() => {
                    axiosClient
                      .delete('/api/users')
                      .then(() => navigate('/'))
                      .catch(() => navigate('/'))
                  }}
                >
                  Hapus akun
                </Button>
              </div>
            </div>
            <div id="filtered">
              <div id="header">
                <h1>Tutorial Anda</h1>
                <Button onClick={() => navigate('/tutorial/new')}>
                  Tambah
                </Button>
              </div>
              <TutorialList>
                {profile.tutorials.map(tutorial => (
                  <Tutorial
                    id={tutorial._id}
                    key={tutorial._id}
                    customKey={tutorial._id}
                    title={tutorial.name}
                    description={tutorial.description}
                    media={tutorial.media}
                    author={profile.name}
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
