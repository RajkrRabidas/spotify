export const formatDuration = (seconds = 0) => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export const imageOrFallback = (src) => src || 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500&auto=format&fit=crop'
