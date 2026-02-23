import React from 'react'
import { BrowserRouter as Router , Routes , Route} from 'react-router-dom'
import CreatePost from './pages/CreatePost'
import Post from './pages/Post'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/create-post' element={<CreatePost/>} />
        <Route path='/' element={<Post/>} />
      </Routes>
    </Router>
  )
}

export default App
