import { Link } from "react-router-dom"
import { useAuthContext } from "../context/AuthContext"
export const Navbar = () => {
  const { user, logout } = useAuthContext()

  return (
    <nav className="w-full flex justify-evenly h-[8vh] bg-amber-200 items-center">
      <Link to="/">Home</Link>
      <Link to="/create">Create post</Link>
      {!user ? (
        <Link to="/auth">Login/Sign up</Link>
      ) : (
        <>
          <Link to="/profile">Profile</Link>
          <button onClick={logout}>Logout</button>
        </>
      )}
    </nav>
  )
}
