import '../styles/RollArea.css'

function RollArea({ coins }) {

  return (
    <div className="roll-area">

      {coins.map((coin, index) => (
        <div
          key={index}
          className={`coin ${coin ? 'white' : 'black'}`}
        ></div>
      ))}

    </div>
  )
}

export default RollArea