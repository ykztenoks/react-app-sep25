import api from "./api"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

const getPosts = async () => {
  try {
    const response = await api.get("/posts")
    return response.data
  } catch (error) {
    console.log(error)
  }
}

const getPost = async (id, setPostToEdit) => {
  try {
    const response = await api.get(`/posts/${id}`)
    //   setPost({
    //     ...response.data,
    //     createdAt: new Date(response.data.createdAt),
    //   })
    if (setPostToEdit) setPostToEdit(response.data)
    return response.data
  } catch (error) {
    console.log(error)
  }
}

const createPost = async (body) => {
  try {
    const response = await api.post("/posts", body)

    toast.success("Created post")

    return response.data
  } catch (error) {
    console.log(error)
  }
}

const editPost = async (body) => {
  try {
    const toConfirm = confirm("are you sure you want to edit it?")
    if (toConfirm) {
      const response = await api.patch(`/posts/${body._id}`, body)
      toast.success("edited succesfuly")

      return response.data
    }
  } catch (error) {
    console.log(error)
  }
}

const deletePost = async (id) => {
  try {
    const confirmDelete = confirm("Are you sure you want to delete?")
    if (confirmDelete) {
      const response = await api.delete(`/posts/${id}`)
      toast.success("Post deleted succesfuly")
      return response.data
    }
  } catch (error) {
    console.log(error)
  }
}

export { getPosts, getPost, createPost, editPost, deletePost }
