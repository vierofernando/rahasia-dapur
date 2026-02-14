import { useNavigate } from 'react-router-dom'
import Button from '../components/Button.js'
import Footer from '../components/Footer.js'
import Header from '../components/Header.js'
import './hero.css'
import useProfile from '../profile.js'

export default function Hero() {
  const { profile } = useProfile({ restricted: false })
  const navigate = useNavigate()

  return (
    <>
      <Header profile={profile}></Header>
      <main>
        <div id="hero">
          <div id="welcome">
            <p id="welcome-to">Selamat datang di</p>
            <h1>Rahasia Dapur</h1>
          </div>
          <div id="sub-welcome">
            <p id="catchphrase">
              <span>Forum utama untuk berbagi tutorial memasak</span>
              <span>
                berbagai resep makanan, baik amatir maupun profesional.
              </span>
            </p>
            <div id="call-to-action">
              <p>Gabung sekarang!</p>
              <div id="auth">
                <Button onClick={() => navigate('/login')}>Masuk</Button>
                <Button onClick={() => navigate('/signup')}>Daftar</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer></Footer>
    </>
  )
}
