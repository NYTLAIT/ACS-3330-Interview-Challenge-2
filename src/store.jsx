import { create } from 'zustand'

const useGameStore = create((set) => ({
  score: 0,
  highscore: 0,
  multiplier: 1,
  clicks: 0,
  click: () => set((state) => {
    const updatedScore = state.score + state.multiplier

    return {
      score: updatedScore,
      highscore: updatedScore >= state.highscore ? updatedScore : state.highscore,
      clicks: state.clicks + 1,
    }

  }),
  buyUpgrade: () => set((state) => ({
    score: state.score - state.multiplier * 10,
    multiplier: state.multiplier + 1
  }))
}))

export default useGameStore