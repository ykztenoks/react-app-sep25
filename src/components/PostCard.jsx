import { Link } from "react-router-dom"
export default function PostCard({ post, editPost, deletePost }) {
  return (
    <div
      className="shadow-sm rounded-md p-4 w-[60vw] hover:scale-105"
      key={post._id}
    >
      <Link to={`/post/${post._id}`}>
        <h3 className="text-slate-400">{post.title}</h3>
      </Link>
      <hr />
      <div className="flex justify-between my-2">
        <p>{post.post}</p>
        {editPost && (
          <div className="flex gap-2 flex-col lg:flex-row">
            <button className="hover-btn">
              <Link to={`/edit/${post._id}`}>edit</Link>
            </button>
            <button className="hover-btn" onClick={() => deletePost(post._id)}>
              delete
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
