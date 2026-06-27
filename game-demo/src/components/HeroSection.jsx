import '../styles/HeroSection.css'

function HeroSection() {
  return (
    <main className="hero">
      <h2>Welcome to Baragasta</h2>

      <p>
        Enter a mysterious world filled with ancient ruins,
        dangerous enemies, forgotten kingdoms, and hidden powers.
      </p>

      <div className="hero-buttons">
        <button>Start Game</button>
        <button>Learn More</button>
      </div>
    </main>
  )
}

export default HeroSection