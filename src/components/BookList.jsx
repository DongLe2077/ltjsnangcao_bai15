import { useCallback, useContext, useEffect } from 'react'
import axios from 'axios'
import { BooksContext } from '../context/books.jsx'
import BookShow from './BookShow.jsx'

const API_URL = 'http://localhost:3001/books'

function BookList() {
  const { books, setBooks } = useContext(BooksContext)

  const loadBooks = useCallback(async () => {
    try {
      const res = await axios.get(API_URL)
      setBooks(res.data)
    } catch (error) {
      console.error('Fetch books failed:', error)
    }
  }, [setBooks])

  useEffect(() => {
    let ignore = false

    const fetchInitialBooks = async () => {
      try {
        const res = await axios.get(API_URL)
        if (!ignore) {
          setBooks(res.data)
        }
      } catch (error) {
        console.error('Fetch books failed:', error)
      }
    }

    fetchInitialBooks()

    return () => {
      ignore = true
    }
  }, [setBooks])

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookShow key={book.id} book={book} onReload={loadBooks} />
      ))}
    </div>
  )
}

export default BookList
