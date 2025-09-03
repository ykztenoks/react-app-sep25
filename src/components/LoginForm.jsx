export default function LoginForm({
  login,
  handleChange,
  setToggleAuth,
  userData,
}) {
  return (
    <form
      className="center flex-col gap-1"
      onSubmit={(e) => {
        e.preventDefault()
        login(userData)
      }}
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
      <button className="hover-btn" type="submit">
        Login
      </button>
      <span>
        Don't have an account?{" "}
        <button
          className="text-blue-400 underline"
          type="button"
          onClick={() => setToggleAuth((prev) => !prev)}
        >
          Sign up
        </button>
      </span>
    </form>
  )
}
