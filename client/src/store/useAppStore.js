import { create } from 'zustand';
import { FALLBACK_FLATS } from '../data/flatsCatalog.js';

export const useAppStore = create((set) => ({
  mode: 'intro', // intro | building | topView | walk
  walkStage: 'lobby', // lobby | lift | door | flat
  selectedFlat: 'A-201',
  lighting: 'day', // day | evening | night
  finish: 'furnished', // bare | unfurnished | furnished
  theme: 'walnut', // walnut | oak | emerald
  flats: FALLBACK_FLATS,
  loading: false,
  error: null,
  activeRoom: null,
  isSitting: false,
  mobileMove: { x: 0, y: 0 },

  setMode: (mode) => set({ mode }),
  setWalkStage: (walkStage) => set({ walkStage }),
  setSelectedFlat: (selectedFlat) => set({ selectedFlat }),
  setLighting: (lighting) => set({ lighting }),
  setFinish: (finish) => set({ finish }),
  setTheme: (theme) => set({ theme }),
  setFlats: (flats) => set({ flats }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setActiveRoom: (activeRoom) => set({ activeRoom }),
  setIsSitting: (isSitting) => set({ isSitting }),
  setMobileMove: (mobileMove) => set({ mobileMove }),
}));
