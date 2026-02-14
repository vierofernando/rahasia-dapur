import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Hero from './pages/Hero.js'
import Login from './pages/Login.js'
import Signup from './pages/Signup.js'
import Home from './pages/Home.js'
import Profile from './pages/Profile.js'
import Tutorial from './pages/Tutorial.js'
import EditProfile from './pages/EditProfile.js'
import NewTutorial from './pages/NewTutorial.js'
import NotFound from './pages/NotFound.js'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/edit" element={<EditProfile />} />
        <Route path="/tutorial/new" element={<NewTutorial />} />
        <Route path="/tutorial/:id" element={<Tutorial />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
