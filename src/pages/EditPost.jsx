import { useState, useEffect } from "react"
import { usePostContext } from "../context/PostContext"
import { useParams } from "react-router-dom"

function EditPost() {
  const { getPost, editPost } = usePostContext()
  const [postToEdit, setPostToEdit] = useState(null)
  const { id } = useParams()

  useEffect(() => {
    getPost(id, setPostToEdit)
  }, [])

  const handleChange = (e) => {
    setPostToEdit((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return postToEdit ? (
    <div>
      <form
        onSubmit={(e) => editPost(postToEdit, e)}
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
    <div className="flex items-center justify-center ">
      <div className="px-3 py-1 text-xs font-medium leading-none text-center text-blue-800  rounded-full animate-pulse  dark:text-blue-200">
        loading...
      </div>
    </div>
  )
}

export default EditPost
