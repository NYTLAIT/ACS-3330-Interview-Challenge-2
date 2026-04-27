import { create } from 'zustand'

const useGameStore = create((set) => ({
  score: 0,
  multiplier: 1,
  clicks: 0,
  click: () => set((state) => ({
    score: state.score + state.multiplier,
    clicks: state.clicks + 1
  })),
  buyUpgrade: () => set((state) => ({
    score: state.score - state.multiplier * 10,
    multiplier: state.multiplier + 1
  }))
}))

export default useGameStore