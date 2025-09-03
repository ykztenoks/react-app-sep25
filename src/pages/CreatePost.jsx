import { useState } from "react"
import { usePostContext } from "../context/PostContext"

function CreatePost() {
  const [newPost, setNewPost] = useState({
    title: "",
    post: "",
  })

  const { createPost } = usePostContext()

  const handleChange = (e) => {
    setNewPost((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }
  return (
    <div className="">
      <form
        onSubmit={(e) => createPost(newPost, e)}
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
    </div>
  )
}

export default CreatePost
