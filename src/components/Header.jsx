import useGameStore from '../store'

function Header() {
  const score = useGameStore((state) => state.score)
  const clicks = useGameStore((state) => state.clicks)
  const highscore = useGameStore((state) => state.highscore)

  return (
    <header className="header">
      <h1>Clicker Game</h1>
      <span className="header-score">Score: {score}</span>
      <div className="more-scores">
        <span>Clicks: {clicks}</span>
        <span>High Score: {highscore}</span>
      </div>

    </header>
  )
}

export default Header