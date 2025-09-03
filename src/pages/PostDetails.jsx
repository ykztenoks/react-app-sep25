import { useEffect, useState } from "react"
import { usePostContext } from "../context/PostContext"
import { useParams } from "react-router-dom"
import PostCard from "../components/PostCard"
function PostDetails() {
  const { getPost } = usePostContext()
  const [post, setPost] = useState(null)
  const { id } = useParams()
  useEffect(() => {
    getPost(id, setPost)
  }, [])

  return post ? (
    <div className="center flex-col my-4">
      <PostCard post={post} />
      <i>{post.owner.username},</i>
      <span>
        {post.createdAt.toLocaleDateString("en-US", {
          weekday: "short",
          month: "long",
          year: "numeric",
          day: "numeric",
        })}
      </span>
    </div>
  ) : (
    <div className="flex items-center justify-center ">
      <div className="px-3 py-1 text-xs font-medium leading-none text-center text-blue-800  rounded-full animate-pulse  dark:text-blue-200">
        loading...
      </div>
    </div>
  )
}

export default PostDetails
