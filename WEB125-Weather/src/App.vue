<script setup>
import {computed,ref} from 'vue'
import SearchBox from './SearchBox.vue'
import {weather,placeId,label,sample} from './weather.js'
const key='fieldnotes-locations-v1-'+(sample?'sample':'live')
function restore(){
  try {const rows=JSON.parse(localStorage.getItem(key));return Array.isArray(rows)?rows.filter(p=>p&&typeof p.name==='string'&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)):[]}catch{return []}
}
const saved=ref(restore()), report=ref(null), loading=ref(false), error=ref(''), notice=ref('')
const selected=ref(null)
const hasSaved=computed(()=>report.value && saved.value.some(p=>placeId(p)===placeId(report.value.location)))
let pending
async function select(place){
  pending?.abort()
  const controller=new AbortController();pending=controller
  selected.value=place;loading.value=true;error.value='';report.value=null;notice.value=''
  try {
    const data=await weather('forecast',placeId(place),controller.signal)
    if(!controller.signal.aborted)report.value=data
  } catch(e){if(!controller.signal.aborted)error.value=e.message}
  finally{if(!controller.signal.aborted)loading.value=false}
}
function persist(message){
  try{localStorage.setItem(key,JSON.stringify(saved.value));notice.value=message}
  catch{notice.value=message+' Browser storage is unavailable, so this change lasts for this session.'}
}
function save(){
  if(hasSaved.value || !report.value)return
  const {name,region,country,lat,lon}=report.value.location
  saved.value.push({name,region,country,lat,lon});persist(name+' saved.')
}
function remove(p){
  saved.value=saved.value.filter(item=>placeId(item)!==placeId(p));persist(p.name+' removed.')
}
select(saved.value[0] || {lat:35.78,lon:-78.64})
</script>
<template>
<a class="skip" href="#main" @click.prevent="$refs.main.focus()">Skip to forecast</a>
<header><div class="wrap mast"><span class="brand"><span aria-hidden="true">☀</span> Fieldnotes</span><span class="edition">WEATHER JOURNAL</span></div></header>
<main id="main" ref="main" tabindex="-1" class="wrap">
<div class="intro"><div><div class="eyebrow">{{sample?'Sample forecast':'Local forecast'}}</div><h1>Weather report<span>.</span></h1></div><SearchBox @choose="select"/></div>
<nav aria-label="Weather views"><RouterLink to="/">Current</RouterLink><RouterLink to="/hourly">Hourly</RouterLink><RouterLink to="/forecast">3 Day Forecast</RouterLink></nav>
<div class="layout"><section class="panel" aria-label="Selected forecast" :aria-busy="loading">
<p v-if="loading" role="status">Loading forecast…</p>
<div v-else-if="error" role="alert"><h2>Forecast unavailable</h2><p>{{error}}</p><button @click="select(selected)">Retry forecast</button></div>
<RouterView v-else-if="report" :report="report" :is-saved="hasSaved" @save="save"/>
</section><aside><h2>Saved places</h2><p v-if="!saved.length" class="muted">Save a city from its current weather report to find it here.</p>
<ul><li v-for="p in saved" :key="placeId(p)"><button class="saved" :title="label(p)" @click="select(p)"><strong>{{p.name}}</strong><small>{{p.region || p.country}}</small></button><button class="remove" :aria-label="'Remove '+p.name" @click="remove(p)">×</button></li></ul>
<div role="status" class="muted">{{notice}}</div></aside></div></main>
<footer class="wrap"><span>Fieldnotes Weather · Tristen A. Hill</span><details><summary>Sources &amp; photo credits</summary><p>Weather data: <a href="https://www.weatherapi.com/">WeatherAPI.com</a>. Sample mode uses illustrative local data.</p><p>Background photographs on Unsplash: <a href="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee">Clear road</a>, <a href="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05">Clouds over hills</a>, <a href="https://images.unsplash.com/photo-1543783810-f8fd9463544a">Rain on glass</a>. <a href="https://unsplash.com/license">Image license</a>.</p></details></footer>
</template>
