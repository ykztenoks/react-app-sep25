import { useAuthContext } from "../context/AuthContext"
import { useQuery } from "@tanstack/react-query"
import { getPosts } from "../services/post.services"
import PostCard from "../components/PostCard"
import Loading from "../components/Loading"

function Profile() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  })

  const { user } = useAuthContext()
  if (isError) return <p>{error.message}</p>
  if (isLoading) return <Loading />

  return (
    <div className="center flex-col gap-4 my-4">
      <h3>Welcome, {user.username}</h3>
      {data
        .filter((post) => post.owner._id === user._id)
        .map((post) => (
          <PostCard post={post} user={user} key={post._id} />
        ))}
    </div>
  )
}

export default Profile
