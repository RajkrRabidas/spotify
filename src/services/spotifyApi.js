import axios from 'axios'

const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID
const redirectUri =
  import.meta.env.VITE_SPOTIFY_REDIRECT_URI ||
  `${window.location.protocol}//127.0.0.1:${window.location.port || '5173'}`
const storageKey = 'rhythmix-spotify-token'

const spotifyClient = axios.create({
  baseURL: 'https://api.spotify.com/v1',
  timeout: 15000,
})

const getHashParams = () => {
  const hash = window.location.hash.replace('#', '')
  return new URLSearchParams(hash)
}

export const spotifyAuth = {
  isConfigured: Boolean(clientId),
  getToken() {
    return localStorage.getItem(storageKey) || ''
  },
  logout() {
    localStorage.removeItem(storageKey)
  },
  connect() {
    if (!clientId) return
    const params = new URLSearchParams({
      client_id: clientId,
      response_type: 'token',
      redirect_uri: redirectUri,
      scope: 'user-read-email',
      show_dialog: 'false',
    })
    window.location.href = `https://accounts.spotify.com/authorize?${params.toString()}`
  },
  syncTokenFromCallback() {
    const hashParams = getHashParams()
    const accessToken = hashParams.get('access_token')
    if (!accessToken) return this.getToken()

    localStorage.setItem(storageKey, accessToken)
    window.history.replaceState({}, document.title, window.location.pathname + window.location.search)
    return accessToken
  },
}

const mapPlaylist = (item) => ({
  id: item.id,
  name: item.name,
  subtitle: `${item.tracks?.total || 0} songs`,
  image: item.images?.[0]?.url || '',
  externalUrl: item.external_urls?.spotify || '',
})

export const spotifyApi = {
  async getFeaturedPlaylists(token, limit = 10) {
    const { data } = await spotifyClient.get('/browse/featured-playlists', {
      headers: { Authorization: `Bearer ${token}` },
      params: { country: 'IN', limit },
    })
    return (data.playlists?.items || []).map(mapPlaylist)
  },
  async searchPlaylists(token, query, limit = 10) {
    const { data } = await spotifyClient.get('/search', {
      headers: { Authorization: `Bearer ${token}` },
      params: { q: query, type: 'playlist', market: 'IN', limit },
    })
    return (data.playlists?.items || []).map(mapPlaylist)
  },
}
