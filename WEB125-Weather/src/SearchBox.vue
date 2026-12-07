<script setup>
import {ref,watch} from 'vue'
import {weather,label,placeId,sample} from './weather.js'
const emit=defineEmits(['choose'])
const query=ref(''), matches=ref([]), message=ref(''), open=ref(false)
watch([query,open], ([value,active],_,cleanup)=>{
  matches.value=[]; message.value=''
  const q=value.trim()
  if(!active || q.length<2) return
  const controller=new AbortController()
  const timer=setTimeout(async()=>{
    try {
      const results=await weather('search',q,controller.signal)
      if(controller.signal.aborted) return
      matches.value=results
      message.value=results.length ? '' : 'No matching locations.'
    } catch { if(!controller.signal.aborted) message.value='Search unavailable. Try again.' }
  },250)
  cleanup(()=>{clearTimeout(timer);controller.abort()})
})
function choose(p){open.value=false;query.value='';emit('choose',p)}
</script>
<template>
<div class="search" @focusout="e=>{if(!e.currentTarget.contains(e.relatedTarget))open=false}" @keydown.esc="open=false">
<label for="city">Find a location</label>
<div class="inputbox"><span aria-hidden="true">⌕</span><input id="city" v-model="query" type="search" autocomplete="off" placeholder="Search by city" maxlength="100" @focus="open=true" @input="open=true" @keydown.enter.prevent="matches.length && choose(matches[0])"></div>
<small v-if="sample">Sample cities: Raleigh, London, Seattle</small>
<div v-if="open && (matches.length || message)" class="results"><button v-for="p in matches" :key="placeId(p)" @click="choose(p)">{{label(p)}}</button><span role="status">{{message}}</span></div>
</div></template>
