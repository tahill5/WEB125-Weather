export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const origin = request.headers.get('Origin')
    const allowed = [env.ALLOWED_ORIGIN, 'http://localhost:5173', 'http://127.0.0.1:5173']
    const headers = { 'Content-Type': 'application/json', 'Vary': 'Origin' }
    if (origin && !allowed.includes(origin)) return new Response(null, {status: 403})
    if (origin) headers['Access-Control-Allow-Origin'] = origin
    const reply = (body, status) => Response.json(body, {status, headers})
    if (request.method !== 'GET') return reply({error: 'Use GET.'}, 405)
    const endpoint = { '/search': 'search.json', '/forecast': 'forecast.json' }[url.pathname]
    const query = url.searchParams.get('q')?.trim()
    if (!endpoint || !query || query.length > 100) return reply({error: 'Invalid weather query.'}, 400)
    if (!env.WEATHER_API_KEY) return reply({error: 'Weather service configuration is incomplete.'}, 503)
    const limit = await env.LIMIT.limit({key: request.headers.get('CF-Connecting-IP') || 'local'})
    if (!limit.success) return reply({error: 'Too many requests. Try again in a minute.'}, 429)
    const upstream = new URL('https://api.weatherapi.com/v1/' + endpoint)
    upstream.searchParams.set('q', query)
    upstream.searchParams.set('key', env.WEATHER_API_KEY)
    if (endpoint === 'forecast.json') upstream.searchParams.set('days', '3')
    try {
      const result = await fetch(upstream, {signal: AbortSignal.timeout(10000)})
      if (!result.ok) {
        const {error} = await result.json()
        if (error?.code === 1006) return reply({error: 'No matching location found.'}, 404)
        return reply({error: error?.code === 2007 ? 'WeatherAPI quota reached.' : 'WeatherAPI is unavailable.'}, 503)
      }
      return reply(await result.json(), 200)
    } catch {
      return reply({error: 'Weather service did not respond. Please retry.'}, 502)
    }
  }
}
