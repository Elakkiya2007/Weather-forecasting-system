// schedule.js — generates a daily schedule based on temperature and weather
(function(){
  const scheduleBody = document.getElementById('scheduleBody');

  function getScheduleForTemp(t){
    const schedule = [];
    
    // Define schedule based on temperature ranges
    if(t >= 40){
      // Extreme heat
      schedule.push({time:'6:00 AM', activity:'🏃 Early Morning Run', desc:'Beat the heat with early exercise before 7 AM'});
      schedule.push({time:'7:00 AM', activity:'🍽️ Breakfast', desc:'Hydrate well, eat light meals'});
      schedule.push({time:'8:00 AM - 11:00 AM', activity:'🏠 Indoor Activities', desc:'Stay indoors, work, hobbies, movies'});
      schedule.push({time:'11:00 AM - 3:00 PM', activity:'🧊 Rest Period', desc:'CRITICAL: Avoid sun. Nap, read, or stay in AC'});
      schedule.push({time:'3:00 PM - 5:00 PM', activity:'💧 Hydration Break', desc:'Drink water frequently, light snacks'});
      schedule.push({time:'5:00 PM - 7:00 PM', activity:'🚶 Evening Walk', desc:'Walk after sun weakens, wear sunscreen'});
      schedule.push({time:'7:00 PM', activity:'🍽️ Dinner', desc:'Light dinner, avoid heavy foods'});
      schedule.push({time:'8:00 PM +', activity:'🌙 Evening Relax', desc:'Cool down, rest, early sleep recommended'});
    } else if(t >= 30){
      // Very warm
      schedule.push({time:'7:00 AM', activity:'🏃 Morning Exercise', desc:'Jog, gym, or outdoor sports'});
      schedule.push({time:'8:00 AM', activity:'🍽️ Breakfast', desc:'Protein-rich, stay hydrated'});
      schedule.push({time:'9:00 AM - 12:00 PM', activity:'💼 Work / Tasks', desc:'Most productive hours, use sunscreen'});
      schedule.push({time:'12:00 PM', activity:'🍽️ Lunch', desc:'Light lunch, lots of water'});
      schedule.push({time:'1:00 PM - 3:00 PM', activity:'☀️ Sun Time', desc:'Beach, parks, outdoor fun with protection'});
      schedule.push({time:'3:00 PM - 5:00 PM', activity:'🏠 Rest', desc:'Indoor time, cool off'});
      schedule.push({time:'5:00 PM - 7:00 PM', activity:'🚴 Outdoor Activity', desc:'Cycling, shopping, social time'});
      schedule.push({time:'7:00 PM', activity:'🍽️ Dinner', desc:'Dinner with friends/family'});
      schedule.push({time:'8:00 PM +', activity:'🌙 Evening', desc:'Relax, entertainment, early bed'});
    } else if(t >= 20){
      // Pleasant weather
      schedule.push({time:'7:00 AM', activity:'🏃 Morning Run', desc:'Perfect for outdoor exercise'});
      schedule.push({time:'8:00 AM', activity:'🍽️ Breakfast', desc:'Full breakfast, enjoy the day'});
      schedule.push({time:'9:00 AM - 12:00 PM', activity:'⛰️ Outdoor Exploration', desc:'Hiking, park visit, outdoor work'});
      schedule.push({time:'12:00 PM', activity:'🍽️ Lunch', desc:'Picnic lunch outside if possible'});
      schedule.push({time:'1:00 PM - 3:00 PM', activity:'🎯 Main Activity', desc:'Sports, sightseeing, adventure'});
      schedule.push({time:'3:00 PM - 4:00 PM', activity:'☕ Break', desc:'Coffee break, rest a bit'});
      schedule.push({time:'4:00 PM - 6:00 PM', activity:'🏖️ Leisure', desc:'Beach, parks, or more activities'});
      schedule.push({time:'6:00 PM', activity:'🍽️ Dinner', desc:'BBQ or outdoor dining'});
      schedule.push({time:'7:00 PM +', activity:'🌅 Evening', desc:'Sunset walk, social time, relax'});
    } else if(t >= 10){
      // Mildly cool
      schedule.push({time:'7:30 AM', activity:'🏃 Morning Jog', desc:'Wear a light layer'});
      schedule.push({time:'8:30 AM', activity:'🍽️ Breakfast', desc:'Warm breakfast, coffee'});
      schedule.push({time:'9:00 AM - 12:00 PM', activity:'💼 Work / Outdoor Tasks', desc:'Productive hours, layer up'});
      schedule.push({time:'12:00 PM', activity:'🍽️ Lunch', desc:'Warm soup or lunch'});
      schedule.push({time:'1:00 PM - 3:00 PM', activity:'🏢 Indoor Work', desc:'Office, shopping, museums'});
      schedule.push({time:'3:00 PM - 5:00 PM', activity:'🚴 Light Activity', desc:'Cycling, walking (wear jacket)'});
      schedule.push({time:'5:00 PM - 6:00 PM', activity:'☕ Warm Drink', desc:'Coffee, tea, hot chocolate break'});
      schedule.push({time:'6:00 PM', activity:'🍽️ Dinner', desc:'Warm, hearty dinner'});
      schedule.push({time:'7:00 PM +', activity:'🏠 Cozy Evening', desc:'Movie, reading, early sleep'});
    } else if(t >= 0){
      // Cold
      schedule.push({time:'8:00 AM', activity:'❄️ Warm Breakfast', desc:'Hot tea, oatmeal, energy'});
      schedule.push({time:'9:00 AM - 12:00 PM', activity:'🏢 Indoor Activities', desc:'Work, shopping, indoor hobbies'});
      schedule.push({time:'12:00 PM', activity:'🍽️ Warm Lunch', desc:'Soup, stew, hot meals'});
      schedule.push({time:'1:00 PM - 3:00 PM', activity:'⛷️ Outdoor Fun', desc:'Sledding, skiing, winter sports (bundle up!)'});
      schedule.push({time:'3:00 PM - 4:00 PM', activity:'☕ Warm Break', desc:'Hot drink, indoor rest'});
      schedule.push({time:'4:00 PM - 5:00 PM', activity:'🏠 Wind Down', desc:'Prepare home for evening'});
      schedule.push({time:'5:00 PM', activity:'🍽️ Dinner', desc:'Hot, warming dinner'});
      schedule.push({time:'6:00 PM +', activity:'🔥 Cozy Night', desc:'Family time, warm blankets, early sleep'});
    } else if(t >= -20){
      // Freezing
      schedule.push({time:'8:00 AM', activity:'🔥 Energy Breakfast', desc:'High-calorie warm breakfast'});
      schedule.push({time:'9:00 AM - 12:00 PM', activity:'🏠 Mostly Indoor', desc:'Essential outdoor tasks only'});
      schedule.push({time:'12:00 PM', activity:'🍽️ Heavy Lunch', desc:'High-calorie warm foods'});
      schedule.push({time:'1:00 PM - 3:00 PM', activity:'⛄ Brief Outdoor Time', desc:'Limit outdoor exposure, keep warm'});
      schedule.push({time:'3:00 PM - 4:00 PM', activity:'☕ Warm Rest', desc:'Thaw out indoors'});
      schedule.push({time:'4:00 PM - 6:00 PM', activity:'🏠 Stay Warm', desc:'Heating on, warm activities'});
      schedule.push({time:'6:00 PM', activity:'🍽️ Heavy Dinner', desc:'Hearty, warming meal'});
      schedule.push({time:'7:00 PM +', activity:'🛏️ Early Sleep', desc:'Rest early, stay warm through night'});
    } else {
      // Extreme cold
      schedule.push({time:'8:00 AM', activity:'⚠️ HIGH ENERGY BREAKFAST', desc:'Maximum calories for warmth'});
      schedule.push({time:'9:00 AM - 5:00 PM', activity:'🏠 STAY INDOORS', desc:'Avoid going outside if possible'});
      schedule.push({time:'12:00 PM', activity:'🔥 HIGH-CALORIE LUNCH', desc:'Soups, stews, hot foods'});
      schedule.push({time:'3:00 PM', activity:'☕ WARM DRINK', desc:'Keep internal temperature up'});
      schedule.push({time:'6:00 PM', activity:'🍽️ HEAVY DINNER', desc:'Maximum warmth and energy'});
      schedule.push({time:'7:00 PM +', activity:'🛏️ EARLY SLEEP', desc:'Stay bundled, minimal movement'});
    }
    
    return schedule;
  }

  function renderSchedule(t){
    const schedule = getScheduleForTemp(t);
    scheduleBody.innerHTML = '';
    
    schedule.forEach((item, idx)=>{
      const row = document.createElement('tr');
      row.style.borderBottom = '1px solid #ddd';
      if(idx % 2 === 0) row.style.backgroundColor = 'rgba(220,180,220,0.1)';
      
      const timeCell = document.createElement('td');
      timeCell.style.padding = '15px';
      timeCell.style.fontWeight = '600';
      timeCell.style.color = '#1a3a5c';
      timeCell.style.minWidth = '140px';
      timeCell.textContent = item.time;
      
      const activityCell = document.createElement('td');
      activityCell.style.padding = '15px';
      
      const activity = document.createElement('div');
      activity.style.fontSize = '16px';
      activity.style.fontWeight = '600';
      activity.style.marginBottom = '6px';
      activity.textContent = item.activity;
      
      const desc = document.createElement('div');
      desc.style.fontSize = '14px';
      desc.style.color = '#555';
      desc.style.lineHeight = '1.5';
      desc.textContent = item.desc;
      
      activityCell.appendChild(activity);
      activityCell.appendChild(desc);
      
      row.appendChild(timeCell);
      row.appendChild(activityCell);
      scheduleBody.appendChild(row);
    });
  }

  // Get temperature from URL and render
  (function(){
    try{
      const params = new URLSearchParams(location.search);
      const t = params.get('temp');
      if(t !== null){
        const v = Number(t);
        if(!Number.isNaN(v)){
          renderSchedule(v);
          return;
        }
      }
    }catch(e){
      console.error(e);
    }
  })();
})();
