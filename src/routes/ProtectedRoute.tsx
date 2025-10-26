import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { isAuthenticated } from '../services/authService'

type Props = { children: React.ReactElement }

const ProtectedRoute: React.FC<Props> = ({ children }) => {
  const location = useLocation()
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}
export default ProtectedRoute
