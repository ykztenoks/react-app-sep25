import { useAuthContext } from "../context/AuthContext"
import { Outlet, Navigate } from "react-router-dom"
function Private() {
  const { user } = useAuthContext()
  return user ? <Outlet /> : <Navigate to="/auth" />
}

export default Private
