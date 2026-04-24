import { useContext } from 'react'
import axios from 'axios'
import { BooksContext } from '../context/books.jsx'

const API_URL = 'http://localhost:3001/books'

function BookEdit({ book, onUpdated }) {
  const { editingId, editTitle, setEditingId, setEditTitle } = useContext(BooksContext)

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) {
      return
    }

    try {
      await axios.put(`${API_URL}/${book.id}`, { title: editTitle })
      setEditingId(null)
      setEditTitle('')
      await onUpdated()
    } catch (error) {
      console.error('Edit book failed:', error)
    }
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditTitle('')
  }

  if (editingId === book.id) {
    return (
      <div className="edit-form">
        <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
        <button onClick={handleSaveEdit}>Save</button>
        <button onClick={handleCancelEdit}>Cancel</button>
      </div>
    )
  }

  return <p className="book-title">{book.title}</p>
}

export default BookEdit
