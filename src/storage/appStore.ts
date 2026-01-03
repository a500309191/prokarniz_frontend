import { create } from 'zustand'

type AppStore = {
  count: number
}

const useStore = create<AppStore>((set) => ({
  count: 1,
  inc: () => set((state) => ({ count: state.count + 1 })),
}))
