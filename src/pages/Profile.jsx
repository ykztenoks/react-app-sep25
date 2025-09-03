import { usePostContext } from "../context/PostContext"
import { useAuthContext } from "../context/AuthContext"
import PostCard from "../components/PostCard"
function Profile() {
  const { posts, editPost, deletePost } = usePostContext()
  const { user } = useAuthContext()

  return (
    <div className="center flex-col gap-4 my-4">
      <h3>Welcome, {user.username}</h3>
      {posts
        .filter((post) => post.owner._id === user._id)
        .map((post) => (
          <PostCard
            post={post}
            editPost={editPost}
            deletePost={deletePost}
            key={post._id}
          />
        ))}
    </div>
  )
}

export default Profile
