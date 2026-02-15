import React, { use } from 'react'
import { AuthContext } from '../provider/AuthProvider'
import { Navigate } from 'react-router'

function Privateroute({children}) {
  const {user,loading} = use(AuthContext)
  console.log(user)

  if (user && user.providerEmail) {
    return children
  }

  return <Navigate to="/login" replace />
}

export default Privateroute