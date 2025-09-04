import { useState, useEffect } from "react"

import { useNavigate, useParams } from "react-router-dom"
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query"
import Loading from "../components/Loading"
import { editPost, getPost } from "../services/post.services"
function EditPost() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const { id } = useParams()

  const [postToEdit, setPostToEdit] = useState(null)
  const { post, isLoading, isError, error } = useQuery({
    queryKey: ["post"],
    queryFn: () => getPost(id, setPostToEdit),
  })

  const { mutate, loading, haveError, errorObj } = useMutation({
    mutationFn: editPost,
    onSuccess: () => {
      queryClient.invalidateQueries(["posts"])
      navigate("/profile")
    },
    onError: (err) => {
      console.log(err)
    },
  })

  useEffect(() => {
    setPostToEdit(post)
  }, [post])

  const handleChange = (e) => {
    setPostToEdit((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  if (isError) return <p>{error.message}</p>
  return postToEdit ? (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          mutate(postToEdit)
        }}
        className="center flex-col gap-2 my-4"
      >
        <label htmlFor="title">title</label>
        <input
          type="text"
          name="title"
          value={postToEdit.title}
          onChange={handleChange}
          className="border-1 rounded-md"
        />
        <label htmlFor="post">post</label>

        <input
          type="text"
          name="post"
          value={postToEdit.post}
          onChange={handleChange}
          className="border-1 rounded-md"
        />
        <button type="submit" className="hover-btn">
          edit
        </button>
      </form>
    </div>
  ) : (
    <Loading />
  )
}

export default EditPost
