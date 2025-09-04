import { useState, useContext, createContext, useEffect } from "react"
import api from "../services/api"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
const PostContext = createContext()

export function PostProvider({ children }) {
  const [posts, setPosts] = useState(null)
  const navigate = useNavigate()

  const getPosts = async () => {
    try {
      const response = await api.get("/posts")
      setPosts(response.data.reverse())
    } catch (error) {
      console.log(error)
    }
  }

  const getPost = async (id, setPost) => {
    try {
      const response = await api.get(`/posts/${id}`)
      setPost({
        ...response.data,
        createdAt: new Date(response.data.createdAt),
      })
    } catch (error) {
      console.log(error)
    }
  }

  const createPost = async (body, e) => {
    e.preventDefault()
    try {
      await api.post("/posts", body)
      getPosts()
      toast.success("Created post")
      navigate("/")
    } catch (error) {
      console.log(error)
    }
  }

  const editPost = async (body, e) => {
    e.preventDefault()
    try {
      const toConfirm = confirm("are you sure you want to edit it?")
      if (toConfirm) {
        await api.patch(`/posts/${body._id}`, body)
        toast.success("edited succesfuly")
        getPosts()
        navigate("/")
      }
    } catch (error) {
      console.log(error)
    }
  }

  const deletePost = async (id) => {
    try {
      const confirmDelete = confirm("Are you sure you want to delete?")
      if (confirmDelete) {
        await api.delete(`/posts/${id}`)
        toast.success("Post deleted succesfuly")
        getPosts()
      }
    } catch (error) {
      console.log(error)
    }
  }

  // useEffect(() => {
  //   getPosts()
  // }, [])

  return (
    <PostContext.Provider
      value={{
        posts,
        setPosts,
        getPost,
        createPost,
        getPosts,
        editPost,
        deletePost,
      }}
    >
      {children}
    </PostContext.Provider>
  )
}

export function usePostContext() {
  const context = useContext(PostContext)
  if (!context) {
    throw new Error("No context provided")
  }
  return context
}
