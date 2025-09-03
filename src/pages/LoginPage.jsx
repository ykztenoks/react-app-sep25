import { useState } from "react"
import { useAuthContext } from "../context/AuthContext"
import SignUpForm from "../components/SignUpForm"
import LoginForm from "../components/LoginForm"
function LoginPage() {
  const [toggleAuth, setToggleAuth] = useState(false)
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
  })
  const { login, signup } = useAuthContext()

  const handleChange = (e) => {
    setUserData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div className="center">
      {toggleAuth ? (
        <SignUpForm
          signup={signup}
          handleChange={handleChange}
          setToggleAuth={setToggleAuth}
          userData={userData}
        />
      ) : (
        <LoginForm
          login={login}
          handleChange={handleChange}
          setToggleAuth={setToggleAuth}
          userData={userData}
        />
      )}
    </div>
  )
}

export default LoginPage
