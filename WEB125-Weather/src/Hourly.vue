<script setup>
import {computed} from 'vue'
import {Chart as ChartJS, CategoryScale,LinearScale,PointElement,LineElement,Tooltip,Legend} from 'chart.js'
import {Line} from 'vue-chartjs'
import {dayLabel,label} from './weather.js'
ChartJS.register(CategoryScale,LinearScale,PointElement,LineElement,Tooltip,Legend)
const props=defineProps(['report'])
const date=computed(()=>props.report.location.localtime.split(' ')[0])
const hours=computed(()=>props.report.forecast.forecastday.find(d=>d.date===date.value)?.hour || [])
function time(h){const n=Number(h.time.split(' ')[1].split(':')[0]);return (n%12||12)+(n<12?' AM':' PM')}
const data=computed(()=>({labels:hours.value.map(time),datasets:[
  {label:'Temperature (°F)',data:hours.value.map(h=>h.temp_f??null),borderColor:'#a8431c',backgroundColor:'#a8431c',pointRadius:2,yAxisID:'temperature'},
  {label:'Precipitation (in)',data:hours.value.map(h=>h.precip_in??null),borderColor:'#12646c',backgroundColor:'#12646c',borderDash:[5,4],pointStyle:'rect',pointRadius:3,yAxisID:'precipitation'}
]}))
const options={responsive:true,maintainAspectRatio:false,animation:false,interaction:{mode:'index',intersect:false},scales:{
  x:{ticks:{maxTicksLimit:7}},temperature:{position:'left',title:{display:true,text:'°F'}},
  precipitation:{position:'right',beginAtZero:true,suggestedMax:0.1,title:{display:true,text:'inches'},grid:{drawOnChartArea:false}}
}}
</script>
<template><article class="sheet"><div class="eyebrow">{{label(report.location)}}</div><h2>Hourly forecast</h2><p>{{dayLabel(date)}} · Local time</p>
<div v-if="hours.length" class="chart"><Line :data="data" :options="options" aria-label="Hourly temperature and precipitation. Exact values follow in the hourly table."/></div><p v-else>Hourly data unavailable for this date.</p>
<details v-if="hours.length"><summary>View hourly data table</summary><table><caption>Temperature and precipitation by hour</caption><thead><tr><th scope="col">Hour</th><th scope="col">Temp (°F)</th><th scope="col">Precip. (in)</th></tr></thead><tbody><tr v-for="h in hours" :key="h.time_epoch??h.time"><th scope="row">{{time(h)}}</th><td>{{h.temp_f??'—'}}</td><td>{{h.precip_in??'—'}}</td></tr></tbody></table></details></article></template>
