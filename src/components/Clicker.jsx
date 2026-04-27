import useGameStore from '../store'

function Clicker() {
  const click = useGameStore((state) => state.click)
  const multiplier = useGameStore((state) => state.multiplier)

  return (
    <div className="clicker">
      <button className="click-button" onClick={click}>
        Click!
      </button>
      <p>+{multiplier} per click</p>
    </div>
  )
}

export default Clicker