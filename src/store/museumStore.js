import { create } from 'zustand'

export const useMuseumStore = create((set) => ({
  activeInfo: null,
  setActiveInfo: (info) => set({ activeInfo: info }),
  soundOn: false,
  toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),
  guidedMode: false,
  setGuidedMode: (v) => set({ guidedMode: v }),
  tourActive: false,
  tourStep: 0,
  tourCaption: null,
  setTour: (patch) => set(patch),
  lowQuality: false,
}))
