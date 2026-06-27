import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import GameBoard from './pages/GameBoard'

import './styles/App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/game" element={<GameBoard />} />
    </Routes>
  )
}

export default App