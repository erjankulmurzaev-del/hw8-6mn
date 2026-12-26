import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useTimerStore = create(
  persist(
    (set) => ({
      mode: 'work',
      durations: { work: 25, short: 5, long: 15 }, 
      timeLeft: null, 
      isRunning: false,
      sessions: 0,

      setMode: (mode) => set({ mode, timeLeft: null, isRunning: false }),
      start: () => set({ isRunning: true }),
      pause: () => set({ isRunning: false }),
      reset: () => set({ timeLeft: null, isRunning: false }),
      tick: () =>
        set((s) => ({ timeLeft: (s.timeLeft ?? s.durations[s.mode] * 60) - 1 })),
      setDuration: (mode, minutes) =>
        set((s) => ({
          durations: { ...s.durations, [mode]: minutes },
          ...(mode === s.mode && { timeLeft: null, isRunning: false }),
        })),
      finish: () =>
        set((s) => ({
          sessions: s.mode === 'work' ? s.sessions + 1 : s.sessions,
          mode: s.mode === 'work' ? 'short' : 'work',
          timeLeft: null,
          isRunning: false,
        })),
    }),
    {
      name: 'pomodoro',
   
      partialize: (s) => ({ durations: s.durations, sessions: s.sessions }),
    },
  ),
)
