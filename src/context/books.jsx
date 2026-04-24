import { createContext, useState } from 'react'
const BooksContext = createContext(null)

function BooksProvider({ children }) {
  const [books, setBooks] = useState([])
  const [title, setTitle] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')

  const valueToShare = {
    books,
    setBooks,
    title,
    editingId,
    editTitle,
    setTitle,
    setEditingId,
    setEditTitle,
  }

  return <BooksContext.Provider value={valueToShare}>{children}</BooksContext.Provider>
}

export { BooksProvider }
export { BooksContext }
