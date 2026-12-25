import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function BlogList() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    axios.get('http://localhost:5000/api/posts').then(res => setPosts(res.data))
  }, [])

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      await axios.delete(`http://localhost:5000/api/posts/${id}`)
      setPosts(posts.filter(p => p._id !== id))
    }
  }

  return (
    <div>
      <h2>All Blog Posts</h2>
      {posts.length === 0 ? <p>No posts yet</p> : posts.map(post => (
        <div key={post._id} style={{border: '1px solid #ddd', padding: '10px', margin: '10px 0'}}>
          <h3>{post.title}</h3>
          <p>Author: {post.author} | Category: {post.category} | Status: {post.status}</p>
          <p>{new Date(post.createdAt).toLocaleDateString()}</p>
          <Link to={`/post/${post._id}`}>View</Link> | 
          <Link to={`/edit/${post._id}`}> Edit</Link> | 
          <button onClick={() => handleDelete(post._id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}