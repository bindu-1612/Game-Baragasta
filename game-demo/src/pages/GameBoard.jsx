import { useState } from 'react'

import '../styles/GameBoard.css'

function GameBoard() {

  // =========================
  // PLAYER PATHS
  // =========================

  const player1Path = [
    [4, 0],
    [4, 1],
    [4, 2],
    [4, 3],
    [4, 4],
    [4, 5],
    [4, 6],
    [4, 7],
    [4, 8],
  ]

  const player2Path = [
    [4, 8],
    [4, 7],
    [4, 6],
    [4, 5],
    [4, 4],
    [4, 3],
    [4, 2],
    [4, 1],
    [4, 0],
  ]

  // =========================
  // STATES
  // =========================

  const [player1Pawns, setPlayer1Pawns] =
    useState(Array(8).fill(-1))

  const [player2Pawns, setPlayer2Pawns] =
    useState(Array(8).fill(-1))

  const [coins, setCoins] =
    useState(Array(8).fill(false))

  const [moveAmount, setMoveAmount] =
    useState(0)

  const [currentPlayer, setCurrentPlayer] =
    useState('player1')

  // =========================
  // ROLL COINS
  // =========================

  const rollCoins = () => {

    const results = []

    let total = 0

    for (let i = 0; i < 8; i++) {

      const value = Math.random() > 0.5

      results.push(value)

      if (value) total++
    }

    setCoins(results)

    setMoveAmount(total || 1)
  }

  // =========================
  // MOVE PAWN
  // =========================

  const movePawn = (index) => {

    if (moveAmount === 0) return

    // PLAYER 1

    if (currentPlayer === 'player1') {

      const updated = [...player1Pawns]

      // Spawn

      if (updated[index] === -1) {
        updated[index] = 0
      }

      // Move

      else {

        updated[index] += moveAmount

        if (updated[index] >= player1Path.length) {
          updated[index] =
            player1Path.length - 1
        }
      }

      setPlayer1Pawns(updated)

      setCurrentPlayer('player2')
    }

    // PLAYER 2

    else {

      const updated = [...player2Pawns]

      if (updated[index] === -1) {
        updated[index] = 0
      }

      else {

        updated[index] += moveAmount

        if (updated[index] >= player2Path.length) {
          updated[index] =
            player2Path.length - 1
        }
      }

      setPlayer2Pawns(updated)

      setCurrentPlayer('player1')
    }

    setMoveAmount(0)
  }

  // =========================
  // BOARD CELLS
  // =========================

  const cells = []

  for (let row = 0; row < 9; row++) {

    for (let col = 0; col < 9; col++) {

      let className = 'cell'

      // PLUS

      if (row === 4 || col === 4) {
        className += ' plus-cell'
      }

      // 7x7 BORDER

      if (
        (row === 1 && col >= 1 && col <= 7) ||
        (row === 7 && col >= 1 && col <= 7) ||
        (col === 1 && row >= 1 && row <= 7) ||
        (col === 7 && row >= 1 && row <= 7)
      ) {
        className += ' border-7'
      }

      // 5x5 BORDER

      if (
        (row === 2 && col >= 2 && col <= 6) ||
        (row === 6 && col >= 2 && col <= 6) ||
        (col === 2 && row >= 2 && row <= 6) ||
        (col === 6 && row >= 2 && row <= 6)
      ) {
        className += ' border-5'
      }

      // 3x3 BORDER

      if (
        (row === 3 && col >= 3 && col <= 5) ||
        (row === 5 && col >= 3 && col <= 5) ||
        (col === 3 && row >= 3 && row <= 5) ||
        (col === 5 && row >= 3 && row <= 5)
      ) {
        className += ' border-3'
      }

      // =========================
      // CROSS MARKS
      // =========================

      const redX =
        (row === 0 && col === 0) ||
        (row === 0 && col === 8) ||
        (row === 8 && col === 0) ||
        (row === 8 && col === 8) ||
        (row === 0 && col === 4) ||
        (row === 4 && col === 0) ||
        (row === 4 && col === 8) ||
        (row === 8 && col === 4)

      const goldX =
        (row === 1 && col === 1) ||
        (row === 1 && col === 7) ||
        (row === 2 && col === 2) ||
        (row === 2 && col === 6) ||
        (row === 6 && col === 2) ||
        (row === 6 && col === 6) ||
        (row === 7 && col === 1) ||
        (row === 7 && col === 7)

      const centerRedX =
        (row === 3 && col === 4) ||
        (row === 4 && col === 3) ||
        (row === 4 && col === 4) ||
        (row === 4 && col === 5) ||
        (row === 5 && col === 4)

      // =========================
      // PLAYER PAWNS
      // =========================

      const player1Here =
        player1Pawns.findIndex(pos => {

          if (pos === -1) return false

          const [r, c] =
            player1Path[pos]

          return r === row && c === col
        })

      const player2Here =
        player2Pawns.findIndex(pos => {

          if (pos === -1) return false

          const [r, c] =
            player2Path[pos]

          return r === row && c === col
        })

      // =========================
      // CELL PUSH
      // =========================

      cells.push(

        <div
          key={`${row}-${col}`}
          className={className}
        >

          {/* RED X */}

          {redX && (
            <div className="x-mark red-x">
              ✕
            </div>
          )}

          {/* GOLD X */}

          {goldX && (
            <div className="x-mark gold-x">
              ✕
            </div>
          )}

          {/* CENTER RED X */}

          {centerRedX && (
            <div className="x-mark red-x center-x">
              ✕
            </div>
          )}

          {/* PLAYER 1 */}

          {player1Here !== -1 && (
            <div className="pawn player1-pawn"></div>
          )}

          {/* PLAYER 2 */}

          {player2Here !== -1 && (
            <div className="pawn player2-pawn"></div>
          )}

        </div>
      )
    }
  }

  return (

    <div className="game-layout">

      {/* PLAYER 1 */}

      <div className="player-panel">

        <h2>Player 1</h2>

        <button
          className="roll-button"
          onClick={rollCoins}
          disabled={currentPlayer !== 'player1'}
        >
          Roll
        </button>

        <div className="pawn-stack">

          {player1Pawns.map((pawn, index) => (

            pawn === -1 && (

              <div
                key={index}
                className="pawn player1-pawn selectable"
                onClick={() => movePawn(index)}
              ></div>

            )
          ))}

        </div>

      </div>

      {/* CENTER */}

      <div className="center-layout">

        <div className="board">
          {cells}
        </div>

        {/* GAVVALU */}

        <div className="roll-area">

          {coins.map((coin, index) => (

            <div
              key={index}
              className={`coin ${coin ? 'white' : 'black'}`}
            ></div>

          ))}

        </div>

        <h2 className="move-display">
          Move: {moveAmount}
        </h2>

      </div>

      {/* PLAYER 2 */}

      <div className="player-panel">

        <h2>Player 2</h2>

        <button
          className="roll-button"
          onClick={rollCoins}
          disabled={currentPlayer !== 'player2'}
        >
          Roll
        </button>

        <div className="pawn-stack">

          {player2Pawns.map((pawn, index) => (

            pawn === -1 && (

              <div
                key={index}
                className="pawn player2-pawn selectable"
                onClick={() => movePawn(index)}
              ></div>

            )
          ))}

        </div>

      </div>

    </div>
  )
}

export default GameBoard