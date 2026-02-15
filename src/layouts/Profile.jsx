import React, { useContext } from 'react'
import Navbar from '../components/Navbar'
import { AuthContext } from '../provider/AuthProvider'

function Profile() {
  const { user } = useContext(AuthContext)

  if (!user) {
    return (
      <>
        <Navbar />
        <p className="text-center mt-10">No profile to show</p>
      </>
    )
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="card bg-base-100 w-96 shadow-xl">
          <div className="card-body items-center text-center">
            
            <img
              src={user.photoURL}
              alt="Profile"
              className="w-24 h-24 rounded-full border"
            />

            <h2 className="card-title mt-4">
              {user.displayName || 'No Name'}
            </h2>

            <p className="text-gray-500">{user.email}</p>

            <div className="card-actions mt-4">
              <button className="btn btn-primary">
                Update Profile
              </button>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default Profile
