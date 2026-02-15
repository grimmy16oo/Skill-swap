import React, { use } from 'react'
import { Link, useNavigate } from 'react-router'
import { AuthContext } from '../provider/AuthProvider'
import Navbar from '../components/Navbar'

function Register() {

  const {user,createUser,setUser,updateUser} = use(AuthContext)
  const navigate = useNavigate()

  const handleRegister = (e) => { 
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photourl = form.photourl.value
    const email = form.email.value;
    const password = form.password.value;

    createUser(email,password)
    .then((result) => {
        // console.log(result)
        alert("Succesfully registered")
        updateUser({displayName:name, photoURL:photourl})
        .then(() => {
            setUser({...user,displayName:name, photoURL:photourl})
            navigate('/')
        })
        .catch((error) =>{
          console.log(error)
          setUser(user)
        })
    })
    .catch((error) => alert(error.message))
  }

  return (
    <>
      <Navbar></Navbar>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl font-bold">Register now!</h1>
          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <form onSubmit={handleRegister}>
                <fieldset className="fieldset">
                  <label className="label">Name</label>
                  <input type="text" name='name' className="input" placeholder="Name" />
                  <label className="label">Photo URL</label>
                  <input type="text" name='photourl' className="input" placeholder="photourl" />
                  <label className="label">Email</label>
                  <input type="email" name='email' className="input" placeholder="Email" />
                  <label className="label">Password</label>
                  <input type="password" name='password' className="input" placeholder="Password" />
                  <div><a className="link link-hover">Already Registered?</a> <Link to={'/login'} className='text-red-600 font-bold'>Login</Link></div>
                  <button type='submit' className="btn btn-neutral mt-4">Register</button>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Register