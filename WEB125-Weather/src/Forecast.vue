<script setup>
import {dayLabel,degrees,label} from './weather.js'
defineProps(['report'])
</script>
<template><article class="sheet"><div class="eyebrow">{{label(report.location)}}</div><h2>3 Day Forecast</h2><table><caption>Daily outlook in degrees Fahrenheit</caption><thead><tr><th scope="col">Date</th><th scope="col">Conditions</th><th scope="col">High</th><th scope="col">Low</th></tr></thead><tbody><tr v-for="d in report.forecast.forecastday" :key="d.date"><th scope="row">{{dayLabel(d.date)}}</th><td>{{d.day.condition.text}}</td><td>{{degrees(d.day.maxtemp_f)}}</td><td>{{degrees(d.day.mintemp_f)}}</td></tr></tbody></table></article></template>
