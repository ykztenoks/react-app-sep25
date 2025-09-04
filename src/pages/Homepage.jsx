import PostList from "../components/PostList.jsx"
import Loading from "../components/Loading.jsx"
import { useQuery } from "@tanstack/react-query"
import { getPosts } from "../services/post.services.js"

function Homepage() {
  // const { posts } = usePostContext()
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  })

  if (isError) {
    return <div>Error: {error.message}</div>
  }

  return isLoading ? <Loading /> : <PostList posts={data} />
}

export default Homepage
