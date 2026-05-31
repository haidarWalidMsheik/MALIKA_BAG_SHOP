import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import photo from './assets/p1.png'

function Home() {
  const [showPhoto, setShowPhoto] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPhoto(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="homePage">
      {showPhoto && (
        <div className="firstOpen">
          <img src={photo} alt="bag" />
        </div>
      )}

      <div className="title">
        <Link to="/">MALIKA BAG</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/register">Registration</Link>
      </div>

      <div className="back">
        <img src={photo} className="photo1" alt="bag" />
      </div>

      <div className="hero">
        <h1>Sophisticated. Feminine. Refined.</h1>
        <p>Discover handbags designed to elevate your everyday style</p>
        <Link to="/menu">
          <button>Shop Now</button>
        </Link>
      </div>

      <div className="r1">
        <h1>Crafted with elegance</h1>
      </div>

      <div className="r2">
        <h1>Designed for confidence.</h1>
      </div>

      <h2 className="logo">MALIKA BAG</h2>
      <div className="line"></div>

      <div className="footer">
        <a href="#">About</a>
        <a href="#">Contact</a>
        <a href="#">Instagram</a>
      </div>

      <p className="copy">© 2026 Malika Bag. All rights reserved.</p>
    </div>
  )
}

export default Home
