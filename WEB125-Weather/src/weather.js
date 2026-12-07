const relay = (import.meta.env.VITE_WEATHER_RELAY || '').replace(/\/$/, '')
export const sample = !relay
export const placeId = p => [p.lat,p.lon].join(',')
export const label = p => [p.name,p.region,p.country].filter(Boolean).join(', ')
export async function weather(action, query, signal) {
  if (sample) {
    const {places,sampleForecast} = await import('./sample.js')
    if (action === 'search') return places.filter(p => label(p).toLowerCase().includes(query.toLowerCase()))
    const place = places.find(p => placeId(p) === query)
    if (!place) throw new Error('This city is unavailable in the sample.')
    return sampleForecast(place)
  }
  const url = new URL(relay+'/'+action)
  url.searchParams.set('q',query)
  const response = await fetch(url,{signal})
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'Unable to load weather.')
  return data
}
export function background(code) {
  if (code === 1000) return 'fair'
  if ([1063,1072,1087,1150,1153,1168,1171,1180,1183,1186,1189,1192,1195,1198,1201,1240,1243,1246,1273,1276].includes(code)) return 'rain'
  return 'clouds'
}
export const degrees = n => Number.isFinite(n) ? Math.round(n)+'°' : '—'
export const dayLabel = s => new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(s+'T12:00:00Z'))
