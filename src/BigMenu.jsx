import { Link } from 'react-router-dom'

function BigMenu() {
  return (
    <div className="bigMenuPage">
      <div className="title menuTitle">
        <Link to="/">MALIKA BAG</Link>
        <Link to="/profile">PROFILE</Link>
      </div>

      <div className="menuContainer">
        <h1>Choose Bag Type</h1>
        <div className="menuBoxes">
          <Link to="/bags/shoulder">Shoulder Bags</Link>
          <Link to="/bags/hand">Hand Bags</Link>
          <Link to="/bags/clutches">Clutches Bags</Link>
          <Link to="/bags/tote">Tote Bags</Link>
          <Link to="/bags/mini">Mini Bags</Link>
          <Link to="/bags/luxury">Luxury Display</Link>
          <Link to="/bags/sets">Sets</Link>
        </div>
      </div>
    </div>
  )
}

export default BigMenu
