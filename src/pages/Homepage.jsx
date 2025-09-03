import { usePostContext } from "../context/PostContext"
import PostList from "../components/PostList.jsx"
function Homepage() {
  const { posts } = usePostContext()

  return <PostList posts={posts} />
}

export default Homepage
