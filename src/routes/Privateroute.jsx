import React, { use } from 'react'
import { AuthContext } from '../provider/AuthProvider'
import { Navigate, useLocation } from 'react-router'

function Privateroute({children}) {
  const {user,loading} = use(AuthContext)
  console.log(user)

  const location = useLocation()
  console.log(location)

  if(loading)
  {
    return <span className="loading loading-spinner loading-xl"></span>
  }

  if (user && user.email) {
    return children
  }

  return <Navigate state={location.pathname} to="/login" replace />
}

export default Privateroute