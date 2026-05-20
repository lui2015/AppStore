import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Search from './pages/Search'
import Category from './pages/Category'
import Detail from './pages/Detail'
import Ranking from './pages/Ranking'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<Search />} />
        <Route path="category/:id" element={<Category />} />
        <Route path="detail/:id" element={<Detail />} />
        <Route path="ranking" element={<Ranking />} />
      </Route>
    </Routes>
  )
}

export default App
