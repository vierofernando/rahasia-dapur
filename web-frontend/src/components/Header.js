import { useNavigate } from 'react-router-dom'

import './header.css'

export default function Header({ profile }) {
  const navigate = useNavigate()

  return (
    <header>
      <nav>
        <div id="links">
          <a id="home" href="/home">
            Rahasia Dapur
          </a>
        </div>
        {profile && (
          <div id="profile-corner">
            <img
              alt="Profile"
              src={
                profile?.image?.length
                  ? profile.image
                  : 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Default_pfp.svg'
              }
              onClick={() => navigate('/profile')}
            ></img>
          </div>
        )}
      </nav>
    </header>
  )
}
