import { useState } from "react"
import { useAuthContext } from "../context/AuthContext"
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
    <div>
      {toggleAuth ? (
        <form
          className="flex items-center flex-col justify-center"
          onSubmit={(e) => signup(userData, e, setToggleAuth)}
        >
          <h3>Sign up</h3>
          <label htmlFor="email">Email</label>
          <input
            className="border-1 rounded-md"
            type="text"
            name="email"
            onChange={handleChange}
          />

          <label htmlFor="username">Username</label>
          <input
            className="border-1 rounded-md"
            type="text"
            name="username"
            onChange={handleChange}
          />

          <label htmlFor="password">Password</label>
          <input
            className="border-1 rounded-md"
            type="password"
            name="password"
            onChange={handleChange}
          />
          <button
            className="border-1 black rounded-2xl p-2 hover:scale-105 transition-all ease-in-out"
            type="submit"
          >
            Sign up
          </button>

          <span>
            Already have an account?
            <button
              className="border-1 black rounded-2xl p-2 hover:scale-105 transition-all ease-in-out"
              type="button"
              onClick={() => setToggleAuth(!toggleAuth)}
            >
              Login
            </button>
          </span>
        </form>
      ) : (
        <form
          className="flex flex-col items-center justify-center"
          onSubmit={(e) => login(userData, e)}
        >
          <h3>Login</h3>

          <label htmlFor="email">Email</label>
          <input
            className="border-1 rounded-md"
            type="text"
            name="email"
            onChange={handleChange}
          />

          <label htmlFor="username">Username</label>
          <input
            className="border-1 rounded-md"
            type="text"
            name="username"
            onChange={handleChange}
          />

          <label htmlFor="password">Password</label>
          <input
            className="border-1 rounded-md"
            type="password"
            name="password"
            onChange={handleChange}
          />
          <button
            className="border-1 black rounded-2xl p-2 hover:scale-105 transition-all ease-in-out"
            type="submit"
          >
            Login
          </button>
          <span>
            Don't have an account?
            <button
              className="border-1 black rounded-2xl p-2 hover:scale-105 transition-all ease-in-out"
              type="button"
              onClick={() => setToggleAuth(!toggleAuth)}
            >
              Sign up
            </button>
          </span>
        </form>
      )}
    </div>
  )
}

export default LoginPage
