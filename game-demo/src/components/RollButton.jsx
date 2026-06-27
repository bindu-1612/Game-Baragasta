import '../styles/RollButton.css'

function RollButton({ onRoll }) {

  return (
    <button
      className="roll-button"
      onClick={onRoll}
    >
      Roll Gavvalu
    </button>
  )
}

export default RollButton