// Fixed examples for exploring the UI before a relay has been configured.
export const places = [
  {name:'Raleigh', region:'North Carolina', country:'United States of America', lat:35.78, lon:-78.64},
  {name:'London', region:'City of London', country:'United Kingdom', lat:51.52, lon:-0.11},
  {name:'Seattle', region:'Washington', country:'United States of America', lat:47.61, lon:-122.33}
]
export function sampleForecast(place) {
  const i = places.findIndex(p => p.lat === place.lat)
  const low = [48,40,44][i], high = [64,52,57][i]
  const conditions = [{text:'Sunny',code:1000},{text:'Light rain',code:1183},{text:'Partly cloudy',code:1003}]
  const forecastday = [0,1,2].map((d) => {
    const date = '2026-12-' + String(7+d).padStart(2,'0')
    const condition = conditions[(i+d)%3]
    return {date, day:{maxtemp_f:high+d, mintemp_f:low+d, condition}, hour:Array.from({length:24}, (_, h) => ({
      time:date+' '+String(h).padStart(2,'0')+':00', temp_f:Math.round(low+d+(high-low)*(1+Math.cos((h-15)*Math.PI/12))/2),
      precip_in:condition.code===1183 && h>=8 && h<=17 ? +(0.08*Math.sin((h-7)*Math.PI/12)).toFixed(2) : 0
    }))}
  })
  return {location:{...place,localtime:'2026-12-07 13:00'},current:{temp_f:forecastday[0].hour[13].temp_f,condition:conditions[i],last_updated:'2026-12-07 13:00'},forecast:{forecastday}}
}
