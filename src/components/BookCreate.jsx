import { useContext } from 'react'
import axios from 'axios'
import { BooksContext } from '../context/books.jsx'

const API_URL = 'http://localhost:3001/books'

function BookCreate() {
  const { title, setTitle, setBooks } = useContext(BooksContext)

  const handleCreateBook = async (e) => {
    e.preventDefault()

    if (!title.trim()) {
      return
    }

    try {
      await axios.post(API_URL, { title })
      setTitle('')
      const res = await axios.get(API_URL)
      setBooks(res.data)
    } catch (error) {
      console.error('Create book failed:', error)
    }
  }

  return (
    <div className="add-book-section">
      <h2>Add a Book</h2>
      <form onSubmit={handleCreateBook}>
        <label htmlFor="title">Title</label>
        <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Create!</button>
      </form>
    </div>
  )
}

export default BookCreate
