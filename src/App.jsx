import { useState } from "react"
import { Toaster } from "react-hot-toast"
import { Navbar } from "./components/Navbar"
import { Route, Routes } from "react-router-dom"
import Homepage from "./pages/Homepage"
import LoginPage from "./pages/LoginPage"
import CreatePost from "./pages/CreatePost"
import PostDetails from "./pages/PostDetails"
import Profile from "./pages/Profile"
import Private from "./pages/Private"
import EditPost from "./pages/EditPost"

function App() {
  return (
    <div>
      <Toaster />
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/auth" element={<LoginPage />} />
        <Route path="/post/:id" element={<PostDetails />} />

        <Route element={<Private />}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/edit/:id" element={<EditPost />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
