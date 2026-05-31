import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Home from './Home.jsx'
import BigMenu from './BigMenu.jsx'
import BagPage from './BagPage.jsx'
import RegistLogin from './RegistLogin.jsx'
import Profile from './Profile.jsx'

function App() {
  const [user, setUser] = useState({
    fullName: 'Haidar Ahmad',
    email: 'haidar.ahmad@example.com',
    city: 'Beirut',
    phone: '+961 70 620 318',
    password: '',
    photo: ''
  })

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<BigMenu />} />
        <Route path="/bags/:type" element={<BagPage user={user} />} />
        <Route path="/register" element={<RegistLogin user={user} setUser={setUser} />} />
        <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
