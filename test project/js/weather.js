// weather.js — fetches weather from OpenWeather and updates the page
// Requires an OpenWeather API key stored in localStorage under 'ow_api_key'.

(async function(){
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchCity');
  const detectBtn = document.getElementById('detectBtn');

  function getApiKey(){
    return localStorage.getItem('ow_api_key');
  }

  async function fetchWeatherByCoords(lat, lon){
    const key = getApiKey();
    if(!key){ alert('Please set your OpenWeather API key'); return; }
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${key}`;
    await fetchAndDisplay(url);
  }

  async function fetchWeatherByCity(city){
    const key = getApiKey();
    if(!key){ alert('Please set your OpenWeather API key'); return; }
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${key}`;
    await fetchAndDisplay(url);
  }

  async function fetchAndDisplay(url){
    try{
      const res = await fetch(url);
      if(!res.ok){
        const err = await res.json();
        alert('OpenWeather error: ' + (err.message || res.status));
        return;
      }
      const data = await res.json();
      updateWeatherUI(data);
    }catch(e){
      console.error(e);
      alert('Network or fetch error: ' + e.message);
    }
  }

  function getWeatherBackground(condition){
    const cond = (condition || '').toLowerCase();
    // sunny/clear
    if(cond.includes('clear') || cond.includes('sunny')) return 'linear-gradient(180deg,#fff9e6,#ffe8cc)';
    // cloudy
    if(cond.includes('cloud')) return 'linear-gradient(180deg,#e8f0f7,#d4e8f7)';
    // rainy
    if(cond.includes('rain') || cond.includes('drizzle')) return 'linear-gradient(180deg,#cfe5f5,#b3d9f2)';
    // thunderstorm
    if(cond.includes('thunder')) return 'linear-gradient(180deg,#a8b8d8,#7d8fb8)';
    // snow
    if(cond.includes('snow')) return 'linear-gradient(180deg,#f0f8ff,#e0f4ff)';
    // mist/fog
    if(cond.includes('mist') || cond.includes('fog')) return 'linear-gradient(180deg,#e8e8f0,#d8d8e8)';
    // default
    return 'linear-gradient(180deg,#dfefff,#f6f5ff)';
  }

  function applyWeatherEffects(condition){
    const cond = (condition || '').toLowerCase();
    const body = document.body;
    const effectContainer = document.getElementById('weatherEffect');
    
    // Remove all weather classes
    body.classList.remove('sunny-weather','cloudy-weather','rainy-weather','storm-weather','snow-weather');
    
    // Clear previous effects
    if(effectContainer) effectContainer.innerHTML = '';
    
    // Apply weather-specific effects
    if(cond.includes('clear') || cond.includes('sunny')){
      body.classList.add('sunny-weather');
    } else if(cond.includes('cloud')){
      body.classList.add('cloudy-weather');
    } else if(cond.includes('rain') || cond.includes('drizzle')){
      body.classList.add('rainy-weather');
      // Create rain drops animation
      if(effectContainer){
        for(let i = 0; i < 80; i++){
          const drop = document.createElement('div');
          drop.className = 'rain-drop';
          drop.style.left = Math.random() * 100 + '%';
          drop.style.animationDelay = (Math.random() * 1) + 's';
          drop.style.animationDuration = (0.8 + Math.random() * 0.4) + 's';
          effectContainer.appendChild(drop);
        }
      }
    } else if(cond.includes('thunder')){
      body.classList.add('storm-weather');
      // Create rain drops for storm
      if(effectContainer){
        for(let i = 0; i < 100; i++){
          const drop = document.createElement('div');
          drop.className = 'rain-drop';
          drop.style.left = Math.random() * 100 + '%';
          drop.style.animationDelay = (Math.random() * 0.8) + 's';
          drop.style.animationDuration = (0.6 + Math.random() * 0.3) + 's';
          effectContainer.appendChild(drop);
        }
      }
    } else if(cond.includes('snow')){
      body.classList.add('snow-weather');
    }
  }

  function updateWeatherUI(data){
    // Store current temp for tips page
    window.currentTemp = data.main.temp;

    // Change background color and apply effects based on weather condition
    const condition = data.weather[0].main;
    document.body.style.background = getWeatherBackground(condition);
    applyWeatherEffects(condition);

    // box1: current
    document.querySelector('.weather-box:nth-child(1) .big').textContent = Math.round(data.main.temp) + '°C';
    document.querySelector('.weather-box:nth-child(1) p:nth-child(3)').textContent = data.weather[0].description;

    // box2: today
    const high = Math.round(data.main.temp_max);
    const low = Math.round(data.main.temp_min);
    document.querySelector('.weather-box:nth-child(2) .big').textContent = `High ${high}°C / Low ${low}°C`;
    document.querySelector('.weather-box:nth-child(2) p:nth-child(3)').textContent = `Feels like ${Math.round(data.main.feels_like)}°C`;

    // box3: details with emojis
    document.querySelector('.weather-box:nth-child(3) .big').textContent = 'Wind & Humidity';
    const ul = document.querySelector('.weather-box:nth-child(3) .small-list');
    ul.innerHTML = '';
    const items = [
      `🌬️ Wind: ${data.wind.speed} m/s`,
      `💧 Humidity: ${data.main.humidity}%`,
      `🔽 Pressure: ${data.main.pressure} hPa`,
      `📍 ${data.name}, ${data.sys.country}`
    ];
    items.forEach(i=>{ const li = document.createElement('li'); li.textContent = i; ul.appendChild(li); });

    // update page title or header to use the simplified brand 'Weather'
    const brand = document.querySelector('.brand');
    if(brand) brand.textContent = `🌤️ Weather — ${data.name}`;

    // populate location details: city, country, continent
    const cityEl = document.getElementById('locCity');
    const countryEl = document.getElementById('locCountry');
    const continentEl = document.getElementById('locContinent');
    if(cityEl) cityEl.textContent = `🏙️ ${data.name}`;
    if(countryEl) countryEl.textContent = `🏳️ ${data.sys.country}`;

    // fetch country details for continent/region using Rest Countries API
    (async ()=>{
      try{
        const code = data.sys.country;
        const rc = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
        if(!rc.ok) throw new Error('country lookup failed');
        const j = await rc.json();
        const info = Array.isArray(j) ? j[0] : j;
        const region = info.region || info.continents && info.continents[0] || '—';
        if(continentEl) continentEl.textContent = `🌍 ${region}`;
      }catch(e){
        if(continentEl) continentEl.textContent = `🌍 —`;
      }
    })();
  }

  // form search
  if(searchForm){
    searchForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const city = searchInput.value.trim();
      if(!city) return alert('Enter a city');
      fetchWeatherByCity(city);
    });
  }

  // detect location
  if(detectBtn){
    detectBtn.addEventListener('click', ()=>{
      if(!navigator.geolocation){ return alert('Geolocation not supported in this browser'); }
      navigator.geolocation.getCurrentPosition(pos=>{
        fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
      }, err=>{
        alert('Geolocation error: ' + err.message);
      });
    });
  }

  // auto-detect on load
  window.addEventListener('load', ()=>{
    // try auto geolocation once
    if(navigator.geolocation){
      navigator.geolocation.getCurrentPosition(pos=>{
        fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
      }, ()=>{
        // ignore error silently
      }, {timeout:5000});
    }
  });
})();
