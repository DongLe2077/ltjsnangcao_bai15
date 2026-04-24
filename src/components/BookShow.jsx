import { useContext } from 'react'
import axios from 'axios'
import { BooksContext } from '../context/books.jsx'
import BookEdit from './BookEdit.jsx'

const API_URL = 'http://localhost:3001/books'

function BookShow({ book, onReload }) {
  const { setEditingId, setEditTitle } = useContext(BooksContext)

  const handleStartEdit = () => {
    setEditingId(book.id)
    setEditTitle(book.title)
  }

  const handleDeleteBook = async () => {
    try {
      await axios.delete(`${API_URL}/${book.id}`)
      await onReload()
    } catch (error) {
      console.error('Delete book failed:', error)
    }
  }

  return (
    <div className="book-card">
      <div className="book-actions">
        <button className="btn-edit" onClick={handleStartEdit} title="Edit">
          ✎
        </button>
        <button className="btn-delete" onClick={handleDeleteBook} title="Delete">
          ✕
        </button>
      </div>
      <img src={`https://picsum.photos/seed/${book.id}/300/200`} alt={book.title} className="book-image" />
      <BookEdit book={book} onUpdated={onReload} />
    </div>
  )
}

export default BookShow