<script setup>
import {computed} from 'vue'
import {degrees,background,dayLabel} from './weather.js'
const props=defineProps(['report','isSaved'])
defineEmits(['save'])
const today=computed(()=>props.report.forecast.forecastday.find(d=>d.date===props.report.location.localtime.split(' ')[0]))
const photo=computed(()=> 'url("'+new URL(import.meta.env.BASE_URL+'images/'+background(props.report.current.condition.code)+'.webp',document.baseURI).href+'")')
</script>
<template><article class="hero" :style="{'--photo':photo}">
<div class="hero-top"><span>{{dayLabel(report.location.localtime.split(' ')[0])}}</span><button :disabled="isSaved" @click="$emit('save')">{{isSaved?'✓ Saved':'+ Save location'}}</button></div>
<div class="city"><h2>{{report.location.name}}</h2><p>{{[report.location.region,report.location.country].filter(Boolean).join(', ')}}</p></div>
<div class="reading">{{degrees(report.current.temp_f)}}<small>F</small></div><strong>{{report.current.condition.text}}</strong>
<div class="range"><span>High <b>{{degrees(today?.day.maxtemp_f)}}</b></span><span>Low <b>{{degrees(today?.day.mintemp_f)}}</b></span></div>
</article></template>
