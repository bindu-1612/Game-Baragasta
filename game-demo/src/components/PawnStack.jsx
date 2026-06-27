import '../styles/PawnStack.css'

function PawnStack({ player }) {

  const pawns = []

  for (let i = 0; i < 8; i++) {
    pawns.push(
      <div
        key={i}
        className={`pawn ${player}`}
      ></div>
    )
  }

  return (
    <div className="pawn-stack-container">

      <h2>{player === 'player1' ? 'Player 1' : 'Player 2'}</h2>

      <div className="pawn-stack">
        {pawns}
      </div>

    </div>
  )
}

export default PawnStack    