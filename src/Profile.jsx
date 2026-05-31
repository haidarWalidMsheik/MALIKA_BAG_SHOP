import { Link } from 'react-router-dom'
import { useState } from 'react'
import image from './assets/def.avif'

function Profile({ user, setUser }) {
  const [openUpdate, setOpenUpdate] = useState(false)

  function changeUser(e) {
    setUser({ ...user, [e.target.name]: e.target.value })
  }

  function changePhoto(e) {
    const file = e.target.files[0]

    if (file) {
      setUser({ ...user, photo: URL.createObjectURL(file) })
    }
  }

  return (
    <div className="profilePage">
      <div className="top">
        <Link to="/menu">Menu</Link>
      </div>

      <div className="image">
        <img src={user.photo || image} alt="profile" />
      </div>

      <div className="profileTitle">
        <h1>{user.fullName}</h1>
        <h1>Elegant Bag Profile</h1>

        <div className="two">
          <button onClick={() => setOpenUpdate(!openUpdate)}>Update</button>
          <button>Wishlist</button>
        </div>

        <div className="three">
          <h2>My Orders <hr />12</h2>
          <h2>My Reviews <hr />12</h2>
          <h2>Favorite Items <hr />12</h2>
        </div>

        <div className="acc">
          <h2>Account Settings</h2>
          <p><strong>Name:</strong> {user.fullName}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone Number:</strong> {user.phone}</p>
          <p><strong>City:</strong> {user.city}</p>
        </div>

        {openUpdate && (
          <div className="acc editAcc">
            <h2>Edit Profile</h2>

            <label>Profile Photo</label>
            <input className="photoInput" type="file" accept="image/*" onChange={changePhoto} />

            <label>Name</label>
            <input name="fullName" value={user.fullName} onChange={changeUser} />

            <label>Email</label>
            <input name="email" value={user.email} onChange={changeUser} />

            <label>Phone Number</label>
            <input name="phone" value={user.phone} onChange={changeUser} />

            <label>City</label>
            <input name="city" value={user.city} onChange={changeUser} />
          </div>
        )}

        <div className="log">
          <button>Logout</button>
        </div>
      </div>
    </div>
  )
}

export default Profile
