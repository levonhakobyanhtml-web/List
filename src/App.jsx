import Header from './component/Header/header'
import Category from './component/CategoryCards/Category'
import Cards from './component/Cards/Cards'
import Footer from './component/Footer/Footer'

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <Category />
      <Cards />
      <Footer />
    </div>
  )
}

export default App
