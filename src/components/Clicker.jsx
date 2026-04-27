function Clicker({ score, setScore, multiplier, clicks, setClicks }) {
  function handleClick() {
    setScore(score + multiplier)
    setClicks(clicks + 1)
  }

  return (
    <div className="clicker">
      <button className="click-button" onClick={handleClick}>
        Click!
      </button>
      <p>+{multiplier} per click</p>
    </div>
  )
}

export default Clicker