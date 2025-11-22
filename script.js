const API_KEY = '03e8c1ac34fe4295aac153601252211';
const BASE = 'http://api.weatherapi.com/v1/current.json';


const $ = id => document.getElementById(id);
const searchBtn = $('searchBtn');
const input = $('locationInput');
const card = $('card');
const placeEl = $('place');
const datetimeEl = $('datetime');
const tempEl = $('temp');
const condEl = $('condition');
const iconEl = $('icon');
const errorEl = $('error');


function getOrdinal(d){
if(d%100 >= 11 && d%100 <=13) return d + 'th';
switch(d%10){
case 1: return d + 'st';
case 2: return d + 'nd';
case 3: return d + 'rd';
default: return d + 'th';
}
}


function formatDateTime(localtime){
const [datePart, timePart] = localtime.split(' ');
const [y,m,d] = datePart.split('-').map(Number);
const dateObj = new Date(y, m-1, d);
const weekday = dateObj.toLocaleDateString('en-US', {weekday:'short'});
const month = dateObj.toLocaleDateString('en-US', {month:'short'});
const dayWithSuffix = getOrdinal(d);
return `${weekday} ${month} ${dayWithSuffix} — ${timePart}`;
}


async function fetchWeather(location){
try{
errorEl.textContent = '';
const url = `${BASE}?key=${API_KEY}&q=${encodeURIComponent(location)}&aqi=yes`;
const res = await fetch(url);
if(!res.ok) throw new Error('Location not found or API error');
const data = await res.json();


const loc = data.location;
const cur = data.current;


placeEl.textContent = `${loc.name}, ${loc.country}`;
datetimeEl.textContent = formatDateTime(loc.localtime);
tempEl.textContent = `${cur.temp_c} °C`;
condEl.textContent = `${cur.condition.text} • Humidity: ${cur.humidity}%`;


if(cur.condition && cur.condition.icon){
iconEl.src = cur.condition.icon.startsWith('//') ? 'https:' + cur.condition.icon : cur.condition.icon;
} else {
iconEl.src = '/mnt/data/3182ad2b-a91b-460e-bd48-633c74daabd1.png';
}


card.classList.remove('hidden');


} catch(err){
card.classList.add('hidden');
errorEl.textContent = err.message;
}
}


searchBtn.addEventListener('click', ()=>{
const loc = input.value.trim();
if(!loc) return errorEl.textContent = 'Please enter a location.';
fetchWeather(loc);
});


input.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') searchBtn.click(); });