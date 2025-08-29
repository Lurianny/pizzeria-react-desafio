import './App.css'
import Navbar from './Navbar.jsx'
import Home from './Home.jsx'
import Footer from './Footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Home />
        <Footer />
      </div>
    </>
  )
}

export default App