import { Link } from 'react-router-dom'
import { useState } from 'react'

function RegistLogin({ user, setUser }) {
  const [page, setPage] = useState('register')

  function changeUser(v) {
    setUser({ ...user, [v.target.name]: v.target.value })
  }

  return (
    <div className="authPage">
      <div className="title">
        <Link to="/">MALIKA BAG</Link>
        <Link to="/menu">Menu</Link>
      </div>

      <div className="choose">
        <div className={page === 'register' ? 'chooseBox activeBox' : 'chooseBox'} onClick={() => setPage('register')}>
          <h2>Register</h2>
          <p>Create new account</p>
        </div>

        <div className={page === 'login' ? 'chooseBox activeBox' : 'chooseBox'} onClick={() => setPage('login')}>
          <h2>Login</h2>
          <p>Already have account</p>
        </div>
      </div>

      <div className="container">
        <div className="work">
          {page === 'register' ? (
            <>
              <h2>Registration Form</h2>

              <label>FULL NAME</label>
              <input name="fullName" value={user.fullName} onChange={changeUser} type="text" placeholder="FULL NAME" />

              <label>EMAIL</label>
              <input name="email" value={user.email} onChange={changeUser} type="email" placeholder="example@gmail.com" />

              <label>CITY</label>
              <input name="city" value={user.city} onChange={changeUser} type="text" placeholder="CITY" />

              <label>PHONE</label>
              <input name="phone" value={user.phone} onChange={changeUser} type="text" placeholder="PHONE" />

              <label>PASSWORD</label>
              <input name="password" value={user.password} onChange={changeUser} type="password" placeholder="password" />

              <button>Register</button>
            </>
          ) : (
            <>
              <h2>Login Form</h2>

              <label>EMAIL</label>
              <input name="email" value={user.email} onChange={changeUser} type="email" placeholder="example@gmail.com" />

              <label>PASSWORD</label>
              <input name="password" value={user.password} onChange={changeUser} type="password" placeholder="password" />

              <button>Login</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default RegistLogin
