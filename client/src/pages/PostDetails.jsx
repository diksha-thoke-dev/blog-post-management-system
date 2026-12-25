import { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams, useNavigate, Link } from 'react-router-dom'

export default function PostDetails() {
  const [post, setPost] = useState(null)
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    axios.get(`http://localhost:5000/api/posts/${id}`).then(res => setPost(res.data))
  }, [id])

  const handleDelete = async () => {
    if (window.confirm('Delete this post?')) {
      await axios.delete(`http://localhost:5000/api/posts/${id}`)
      navigate('/')
    }
  }

  if (!post) return <p>Loading...</p>

  return (
    <div>
      <h2>{post.title}</h2>
      <p><b>Author:</b> {post.author}</p>
      <p><b>Category:</b> {post.category}</p>
      <p><b>Status:</b> {post.status}</p>
      <p>{post.content}</p>
      <Link to={`/edit/${post._id}`}><button>Edit</button></Link>{' '}
      <button onClick={handleDelete} style={{color: 'red'}}>Delete</button>{' '}
      <Link to="/">Back to Home</Link>
    </div>
  )
}