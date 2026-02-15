import React, { use, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { AuthContext } from '../provider/AuthProvider'
import Navbar from '../components/Navbar';

function Login() {
  const {user,signIn} = use(AuthContext);
  const [error,setError] = useState("")

  const location = useLocation()
  const navigate = useNavigate()
  console.log(location)

  const handleLogin = (e) => {
    e.preventDefault()
    const form = e.target
    const email = form.email.value
    const password = form.password.value

    signIn(email,password)
    .then((result) => {
      alert("Succesfully logged in")
      const user = result.user;
      navigate(location.state? location.state : "/")
  })
  .catch((error) => {
    const errorCode = error.code;
    setError(errorCode)
  });
  }

  return (
    <>
    <Navbar></Navbar>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl font-bold">Login now!</h1>
          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <form onSubmit={handleLogin}>
                <fieldset className="fieldset">
                  <label className="label">Email</label>
                  <input type="email" name='email' className="input" placeholder="Email" required/>
                  <label className="label">Password</label>
                  <input type="password" name='password' className="input" placeholder="Password" required/>
                  <div><a className="link link-hover">No account?</a> <Link to={'/register'} className='text-red-600 font-bold'>Register</Link></div>
                  {
                    error && <p className='text-red-600'>{error}</p>
                  }
                  <button className="btn btn-neutral mt-4">Login</button>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login