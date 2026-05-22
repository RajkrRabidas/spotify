import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

const baseState = {
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.8,
  muted: false,
  repeatMode: 'off',
  shuffle: false,
  queue: [],
  queueIndex: 0,
  likedSongs: [],
  playlists: [{ id: 'favorites', name: 'Favorites Mix', tracks: [] }],
  recentlyPlayed: [],
}

const uniqueById = (tracks) => {
  const map = new Map()
  tracks.forEach((track) => map.set(track.id, track))
  return [...map.values()]
}

export const usePlayerStore = create(
  persist(
    (set, get) => ({
      ...baseState,
      setQueue: (queue, startIndex = 0, autoPlay = true) =>
        set({
          queue,
          queueIndex: startIndex,
          currentTrack: queue[startIndex] ?? null,
          isPlaying: autoPlay,
        }),
      playTrack: (track, queue = null) => {
        const state = get()
        const nextQueue = queue || state.queue
        const index = nextQueue.findIndex((item) => item.id === track.id)
        set({
          currentTrack: track,
          queue: queue || state.queue,
          queueIndex: index >= 0 ? index : state.queueIndex,
          isPlaying: true,
        })
      },
      togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
      setPlaying: (isPlaying) => set({ isPlaying }),
      setCurrentTime: (currentTime) => set({ currentTime }),
      setDuration: (duration) => set({ duration }),
      setVolume: (volume) => set({ volume, muted: volume === 0 }),
      toggleMute: () => set((state) => ({ muted: !state.muted })),
      toggleShuffle: () => set((state) => ({ shuffle: !state.shuffle })),
      cycleRepeatMode: () => {
        const order = ['off', 'all', 'one']
        set((state) => ({ repeatMode: order[(order.indexOf(state.repeatMode) + 1) % order.length] }))
      },
      playNext: () => {
        const state = get()
        if (!state.queue.length) return
        if (state.repeatMode === 'one' && state.currentTrack) {
          set({ currentTime: 0, isPlaying: true })
          return
        }
        const nextIndex = state.shuffle
          ? Math.floor(Math.random() * state.queue.length)
          : state.queueIndex + 1

        if (nextIndex >= state.queue.length) {
          if (state.repeatMode === 'all') {
            set({ queueIndex: 0, currentTrack: state.queue[0], currentTime: 0, isPlaying: true })
            return
          }
          set({ isPlaying: false })
          return
        }

        set({ queueIndex: nextIndex, currentTrack: state.queue[nextIndex], currentTime: 0, isPlaying: true })
      },
      playPrev: () => {
        const state = get()
        if (!state.queue.length) return
        const prevIndex = state.queueIndex <= 0 ? 0 : state.queueIndex - 1
        set({ queueIndex: prevIndex, currentTrack: state.queue[prevIndex], currentTime: 0, isPlaying: true })
      },
      addToRecentlyPlayed: (track) =>
        set((state) => ({
          recentlyPlayed: uniqueById([track, ...state.recentlyPlayed]).slice(0, 30),
        })),
      toggleLikeSong: (track) =>
        set((state) => {
          const liked = state.likedSongs.some((item) => item.id === track.id)
          return { likedSongs: liked ? state.likedSongs.filter((item) => item.id !== track.id) : [track, ...state.likedSongs] }
        }),
      createPlaylist: (name) =>
        set((state) => ({
          playlists: [...state.playlists, { id: crypto.randomUUID(), name, tracks: [] }],
        })),
      addToPlaylist: (playlistId, track) =>
        set((state) => ({
          playlists: state.playlists.map((playlist) =>
            playlist.id === playlistId
              ? { ...playlist, tracks: uniqueById([track, ...playlist.tracks]) }
              : playlist,
          ),
        })),
      removeFromPlaylist: (playlistId, trackId) =>
        set((state) => ({
          playlists: state.playlists.map((playlist) =>
            playlist.id === playlistId
              ? { ...playlist, tracks: playlist.tracks.filter((track) => track.id !== trackId) }
              : playlist,
          ),
        })),
    }),
    {
      name: 'rhythmix-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentTrack: state.currentTrack,
        isPlaying: false,
        currentTime: state.currentTime,
        volume: state.volume,
        muted: state.muted,
        repeatMode: state.repeatMode,
        shuffle: state.shuffle,
        queue: state.queue,
        queueIndex: state.queueIndex,
        likedSongs: state.likedSongs,
        playlists: state.playlists,
        recentlyPlayed: state.recentlyPlayed,
      }),
    },
  ),
)
