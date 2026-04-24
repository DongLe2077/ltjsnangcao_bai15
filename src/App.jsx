import './App.css'
import BookCreate from './components/BookCreate.jsx'
import BookList from './components/BookList.jsx'
import BookEdit from './components/BookEdit.jsx'
import BookShow from './components/BookShow.jsx'

function App() {
  return (
    <div className="app">
      <h1>Reading List</h1>
      <BookList />
      <BookCreate />
    </div>
  )
}

export default App
