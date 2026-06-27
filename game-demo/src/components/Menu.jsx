import '../styles/Menu.css'
import { useNavigate } from 'react-router-dom'

function Menu() {

  const navigate = useNavigate()

  return (
    <div className="menu">
      <ul>

        <li onClick={() => navigate('/game')}>
          New Game
        </li>

        <li>Load Game</li>

        <li>Settings</li>

        <li>Exit</li>

      </ul>
    </div>
  )
}

export default Menu