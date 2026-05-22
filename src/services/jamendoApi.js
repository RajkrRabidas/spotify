import axios from 'axios'

const hasCustomClientId = Boolean(import.meta.env.VITE_JAMENDO_CLIENT_ID)
const clientId = import.meta.env.VITE_JAMENDO_CLIENT_ID || '709fa152'

if (!hasCustomClientId) {
  console.warn('Using Jamendo demo client ID. Add your own VITE_JAMENDO_CLIENT_ID in .env for personal use.')
}

const jamendo = axios.create({
  baseURL: 'https://api.jamendo.com/v3.0',
  timeout: 15000,
})

const buildStreamUrl = (trackId) =>
  `https://api.jamendo.com/v3.0/tracks/file/?client_id=${clientId}&id=${trackId}&audioformat=mp31&action=stream`

const mapTrack = (item) => ({
  id: String(item.id),
  title: item.name,
  artistName: item.artist_name,
  artistId: item.artist_id ? String(item.artist_id) : null,
  albumId: item.album_id ? String(item.album_id) : null,
  albumName: item.album_name,
  image: item.album_image,
  audio: buildStreamUrl(item.id),
  duration: Number(item.duration || 0),
})

export const jamendoApi = {
  async getTracksByQuery(query, limit = 12) {
    const { data } = await jamendo.get('/tracks', {
      params: {
        client_id: clientId,
        format: 'json',
        search: query,
        audioformat: 'mp31',
        track_type: 'single,albumtrack',
        limit,
      },
    })

    return (data.results || []).map(mapTrack).filter((t) => t.audio)
  },
  async getTrendingTracks(limit = 24) {
    const { data } = await jamendo.get('/tracks', {
      params: {
        client_id: clientId,
        format: 'json',
        order: 'popularity_total',
        audioformat: 'mp31',
        track_type: 'single,albumtrack',
        limit,
      },
    })
    return (data.results || []).map(mapTrack).filter((t) => t.audio)
  },
  async getCollection(query, fallbackQuery = 'music', limit = 10) {
    const tracks = await this.getTracksByQuery(query, limit)
    if (tracks.length) return tracks
    return this.getTracksByQuery(fallbackQuery, limit)
  },
  async searchAll(query, limit = 12) {
    const [tracksRes, albumsRes, artistsRes] = await Promise.all([
      jamendo.get('/tracks', {
        params: {
          client_id: clientId,
          format: 'json',
          search: query,
          audioformat: 'mp31',
          track_type: 'single,albumtrack',
          limit,
        },
      }),
      jamendo.get('/albums', { params: { client_id: clientId, format: 'json', search: query, order: 'popularity_total', limit } }),
      jamendo.get('/artists', { params: { client_id: clientId, format: 'json', search: query, order: 'popularity_total', limit } }),
    ])

    return {
      tracks: (tracksRes.data.results || []).map(mapTrack).filter((t) => t.audio),
      albums: (albumsRes.data.results || []).map((item) => ({
        id: String(item.id),
        name: item.name,
        artistName: item.artist_name,
        artistId: item.artist_id ? String(item.artist_id) : null,
        image: item.image,
      })),
      artists: (artistsRes.data.results || []).map((item) => ({
        id: String(item.id),
        name: item.name,
        image: item.image,
      })),
    }
  },
  async getAlbumById(albumId) {
    const { data } = await jamendo.get('/albums/tracks', {
      params: { client_id: clientId, format: 'json', id: albumId, audioformat: 'mp31' },
    })
    const album = data.results?.[0]
    if (!album) return null
    return {
      id: String(album.id),
      name: album.name,
      artistName: album.artist_name,
      artistId: album.artist_id ? String(album.artist_id) : null,
      image: album.image,
      tracks: (album.tracks || []).map((item) => mapTrack({ ...item, album_name: album.name, album_image: album.image })),
    }
  },
  async getArtistById(artistId) {
    const [artistRes, tracksRes] = await Promise.all([
      jamendo.get('/artists', { params: { client_id: clientId, format: 'json', id: artistId } }),
      jamendo.get('/tracks', {
        params: {
          client_id: clientId,
          format: 'json',
          artist_id: artistId,
          order: 'popularity_total',
          audioformat: 'mp31',
          track_type: 'single,albumtrack',
          limit: 40,
        },
      }),
    ])

    const artist = artistRes.data.results?.[0]
    return {
      id: String(artist?.id || artistId),
      name: artist?.name || 'Unknown Artist',
      image: artist?.image,
      tracks: (tracksRes.data.results || []).map(mapTrack).filter((t) => t.audio),
    }
  },
}
