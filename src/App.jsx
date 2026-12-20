import { useState } from 'react'
import Header from './component/Header/header'
import Category from './component/CategoryCards/Category'
import Cards from './component/Cards/Cards'
import Footer from './component/Footer/Footer'

import FavoritesHeader from './Components/Header/header'
import Nav from './Components/NavBar/Nav'
import FavoritesFooter from './Components/Footer/Footer'

function App() {
  const [page, setPage] = useState('home')

  if (page === 'favorites') {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <FavoritesHeader
        onHome={() => setPage('home')}
        onFavorites={() => setPage('favorites')}
      />
      <Nav />
      <FavoritesFooter />
    </div>
  )
}


  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header
        onHome={() => setPage('home')}
        onFavorites={() => setPage('favorites')}
      />
      <Category />
      <Cards />
      <Footer />
    </div>
  )
}

export default App
