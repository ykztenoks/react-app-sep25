import PostCard from "./PostCard"

export default function PostList({ posts }) {
  return (
    <div className="center flex-col gap-4 my-4">
      {posts ? (
        posts.map((post) => <PostCard post={post} key={post._id} />)
      ) : (
        <div className="flex items-center justify-center ">
          <div className="px-3 py-1 text-xs font-medium leading-none text-center text-blue-800  rounded-full animate-pulse  dark:text-blue-200">
            loading...
          </div>
        </div>
      )}
    </div>
  )
}
