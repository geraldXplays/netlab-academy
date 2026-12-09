import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { localAdapter } from '@/lib/storage'

/** Per-subject study progress (flashcards known, best quiz score, axes read). */
interface SubjectsState {
  known: Record<string, true>
  bestQuiz: Record<string, number>
  read: Record<string, true>
  toggleKnown: (key: string) => void
  setBest: (subject: string, score: number) => void
  markRead: (key: string) => void
}

export const useSubjects = create<SubjectsState>()(
  persist(
    (set) => ({
      known: {},
      bestQuiz: {},
      read: {},
      toggleKnown: (key) =>
        set((s) => {
          const known = { ...s.known }
          if (known[key]) delete known[key]
          else known[key] = true
          return { known }
        }),
      setBest: (subject, score) => set((s) => ({ bestQuiz: { ...s.bestQuiz, [subject]: Math.max(score, s.bestQuiz[subject] ?? 0) } })),
      markRead: (key) => set((s) => (s.read[key] ? s : { read: { ...s.read, [key]: true } })),
    }),
    { name: 'netlab:subjects', storage: createJSONStorage(() => localAdapter) },
  ),
)
