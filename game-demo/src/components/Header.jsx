import '../styles/Header.css'

function Header() {
  return (
    <header className="header">
      <h1 className="logo">BARAGASTA</h1>

      <nav className="nav-menu">
        <a href="#">Home</a>
        <a href="#">Story</a>
        <a href="#">Characters</a>
        <a href="#">Play</a>
      </nav>
    </header>
  )
}

export default Header