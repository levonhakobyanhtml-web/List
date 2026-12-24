import { Routes, Route } from 'react-router-dom'
import Header from './component/Header/header'
import Category from './component/CategoryCards/Category'
import Cards from './component/Cards/Cards'
import Footer from './component/Footer/Footer'

import FavoritesHeader from './Components/Header/header'
import Nav from './Components/NavBar/Nav'
import FavoritesFooter from './Components/Footer/Footer'

import HelpText from './Help/Text/Text'
import Verification from './ComponentSign/Verification/Verification'

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Category />
              <Cards />
              <Footer />
            </>
          }
        />

        <Route
          path="/favorites"
          element={
            <>
              <FavoritesHeader />
              <Nav />
              <FavoritesFooter />
            </>
          }
        />

        <Route
          path="/help"
          element={
            <>
              <Header />
              <HelpText />
              <Footer />
            </>
          }
        />

        <Route
          path="/verification"
          element={
            <>
              <Header />
              <Verification />
              <Footer />
            </>
          }
        />
      </Routes>
    </div>
  )
}

export default App