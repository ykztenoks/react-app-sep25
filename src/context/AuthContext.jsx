import { useState, useContext, createContext, useEffect } from "react"
import api from "../services/api"
import { useNavigate } from "react-router-dom"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  //create functions ex: authorize, login, signup, logout
  const authorize = async (jwt) => {
    if (!jwt) {
      setUser(null)
      return
    }
    try {
      const response = await api.get("/auth/verify")

      setUser(response.data.user)
    } catch (error) {
      console.log(error)
      setUser(null)
    }
  }

  const login = async (body, e) => {
    e.preventDefault()
    try {
      const response = await api.post("/auth/login", body)
      setUser(response.data.user)
      localStorage.setItem("authToken", response.data.authToken)
      navigate("/")
      return
    } catch (error) {
      console.log(error)
    }
  }

  const signup = async (body, e, setToggleAuth) => {
    e.preventDefault()
    try {
      const response = await api.post("/auth/signup", body)

      if (response.status === 200 || response.status === 201) {
        setToggleAuth((prev) => !prev)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("authToken")
    navigate("/auth")
  }

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    authorize(token)
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, setUser, authorize, login, signup, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("context must be used inside a provider")
  }
  return context
}
