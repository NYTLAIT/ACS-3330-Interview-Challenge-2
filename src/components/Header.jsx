function Header({ score, clicks }) {
  return (
    <header className="header">
      <h1>Clicker Game</h1>
      <span className="header-score">Score: {score}</span>
      <h1>Clicks: {clicks}</h1>
    </header>
  )
}

export default Header