import { Link } from "react-router-dom"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deletePost } from "../services/post.services"
export default function PostCard({ post, user }) {
  const queryClient = useQueryClient()

  const { mutate, isLoading, isError, error } = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries(["posts"])
    },
  })

  return (
    <div
      className="shadow-sm rounded-md p-4 w-[60vw] hover:scale-105"
      key={post._id}
    >
      <Link to={`/post/${post._id}`}>
        <h3 className="text-slate-400">{post.title}</h3>
      </Link>
      <hr />
      <div className="flex justify-between my-2">
        <p>{post.post}</p>
        {user && user._id === post.owner._id && (
          <div className="flex gap-2 flex-col lg:flex-row">
            <button className="hover-btn">
              <Link to={`/edit/${post._id}`}>edit</Link>
            </button>
            <button className="hover-btn" onClick={() => mutate(post._id)}>
              delete
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
