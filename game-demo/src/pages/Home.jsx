import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSection from '../components/HeroSection'
import Menu from '../components/Menu'

import '../styles/Home.css'

function Home() {
  return (
    <div className="home">
      <Header />
      <Menu />
      <HeroSection />
      <Footer />
    </div>
  )
}

export default Home