import Footer from '../components/Footer.js'
import Header from '../components/Header.js'
import './notfound.css'

export default function NotFound() {
  return (
    <>
      <Header profile={null}></Header>
      <main>
        <p id="not-found">
          <b>
            404 <i>Not Found</i>
          </b>
          : Halaman yang Anda tuju tidak tersedia.
        </p>
      </main>
      <Footer></Footer>
    </>
  )
}
