import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

export default function AddEdit() {
  const [form, setForm] = useState({ title: '', content: '', author: '', category: '', status: 'Draft' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5000/api/posts/${id}`).then(res => setForm(res.data))
    }
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title || !form.content || !form.author || !form.category) {
      setError('All fields are required!')
      return
    }
    try {
      if (id) {
        await axios.put(`http://localhost:5000/api/posts/${id}`, form)
      } else {
        await axios.post('http://localhost:5000/api/posts', form)
      }
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    }
  }

  return (
    <div>
      <h2>{id ? 'Edit Post' : 'Add New Post'}</h2>
      {error && <p style={{color: 'red'}}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} /><br /><br />
        <textarea placeholder="Content" value={form.content} onChange={e => setForm({...form, content: e.target.value})} /><br /><br />
        <input placeholder="Author" value={form.author} onChange={e => setForm({...form, author: e.target.value})} /><br /><br />
        <input placeholder="Category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} /><br /><br />
        <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
          <option>Draft</option>
          <option>Published</option>
        </select><br /><br />
        <button type="submit">{id ? 'Update' : 'Add'} Post</button>
      </form>
    </div>
  )
}