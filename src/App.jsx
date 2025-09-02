import { useState } from "react"
import { Route, Routes } from "react-router-dom"
import Homepage from "./pages/Homepage"
import LoginPage from "./pages/LoginPage"
import CreatePost from "./pages/CreatePost"
import PostDetails from "./pages/PostDetails"
import { Navbar } from "./components/Navbar"
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/auth" element={<LoginPage />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/post/:id" element={<PostDetails />} />
      </Routes>
    </div>
  )
}

export default App
