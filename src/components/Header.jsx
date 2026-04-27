import useGameStore from '../store'

function Header() {
  const score = useGameStore((state) => state.score)
  const clicks = useGameStore((state) => state.clicks)

  return (
    <header className="header">
      <h1>Clicker Game</h1>
      <span className="header-score">Score: {score}</span>
      <span>Clicks: {clicks}</span>
    </header>
  )
}

export default Header