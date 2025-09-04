import { useState } from "react"
// import { usePostContext } from "../context/PostContext"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createPost } from "../services/post.services"
import { useNavigate } from "react-router-dom"
function CreatePost() {
  const [newPost, setNewPost] = useState({
    title: "",
    post: "",
  })
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { mutate, isLoading, isError, error } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] })
      navigate("/")
    },
    onError: () => {
      console.log(error)
    },
  })
  // const { createPost } = usePostContext()

  const handleChange = (e) => {
    setNewPost((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div className="">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          mutate(newPost)
        }}
        className="center flex-col gap-1"
      >
        <label htmlFor="title">title</label>
        <input
          className="border-1 rounded-md"
          type="text"
          name="title"
          onChange={handleChange}
        />
        <label htmlFor="post">post</label>

        <input
          className="border-1 rounded-md"
          type="text"
          name="post"
          onChange={handleChange}
        />
        <button type="submit" className="hover-btn">
          submit
        </button>
      </form>

      <p>{isError && error.message}</p>
    </div>
  )
}

export default CreatePost
