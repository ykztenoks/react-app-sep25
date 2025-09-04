import PostCard from "./PostCard"

export default function PostList({ posts }) {
  return (
    <div className="center flex-col gap-4 my-4">
      {posts.map((post) => (
        <PostCard post={post} key={post._id} />
      ))}
    </div>
  )
}
