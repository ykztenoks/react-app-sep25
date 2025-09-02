import { Link } from "react-router-dom"
import { useAuthContext } from "../context/AuthContext"
export const Navbar = () => {
  const { user } = useAuthContext()
  console.log(user)
  return (
    <nav className="w-full flex justify-evenly h-[8vh] bg-amber-200 items-center">
      <Link to="/">Home</Link>
      <Link to="/create">Create post</Link>
      {user && <Link to="/auth">Login/Sign up</Link>}
    </nav>
  )
}
