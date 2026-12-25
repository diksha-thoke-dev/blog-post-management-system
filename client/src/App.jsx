import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import BlogList from './pages/BlogList'
import AddEdit from './pages/AddEdit'
import PostDetails from './pages/PostDetails'

export default function App() {
  return (
    <BrowserRouter>
      <div style={{padding: '20px', fontFamily: 'sans-serif'}}>
        <h1>Blog Post Management System</h1>
        <Link to="/">Home</Link> | <Link to="/add">Add New Post</Link>
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/add" element={<AddEdit />} />
          <Route path="/edit/:id" element={<AddEdit />} />
          <Route path="/post/:id" element={<PostDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}