// tips.js — shows emoji-rich tips based on temperature ranges (per 10°C)
(function(){
  const dynamic = document.getElementById('dynamicTips');
  const headerMsg = document.getElementById('headerMsg');

  function tipsForTemp(t){
    const tips = [];
    // Use if/else per 10-degree ranges
    if(t >= 40){
      tips.push('🔥 Extreme heat — stay hydrated, avoid direct sun between 11am-3pm.');
      tips.push('👕 Wear lightweight breathable clothing.');
      tips.push('🌡️ Keep pets and vulnerable people in cool places.');
      tips.push('🧴 Apply sunscreen to protect your skin from UV rays.');
    } else if(t >= 30){
      tips.push('☀️ Very warm — wear light clothing.');
      tips.push('💧 Drink water frequently to avoid dehydration.');
      tips.push('🕶️ Sunglasses and hat recommended.');
      tips.push('🧴 Apply sunscreen to protect your skin from UV rays.');
    } else if(t >= 20){
      tips.push('🌤️ Pleasant — a great day for outdoor activities like shopping.');
      tips.push('🧥 Carry a light layer for cooler evenings.');
      tips.push('🚶 Take walks but monitor sun exposure.');
      tips.push('🥤 Stay hydrated and have some fruit juices');
    } else if(t >= 10){
      tips.push('🧥 Mildly cool — wear layers and a light jacket.');
      tips.push('💧 Keep yourself moderately hydrated');
      tips.push('🌬️ Expect breeze; consider a windproof layer if biking.');
      tips.push('☕ A warm drink is a nice option.');
    } else if(t >= 0){
      tips.push('❄️ Cold — wear insulated clothing, gloves, and a hat.');
      tips.push('🧤 Protect fingers and ears from the cold.');
      tips.push('⚠️ Watch for icy surfaces on roads and paths.');
      tips.push('🥤 Have some hot drinks to maintain your body temperature');
    } else if(t >= -20){
      tips.push('🥶 Freezing — heavy coat, thermal layers, and warm boots.');
      tips.push('🔥 Keep heating sources safe and ventilated.');
      tips.push('🚗 Prepare your car for cold starts and check antifreeze.');
      tips.push('🍿Spend a day by watching movies in Netflix');
    } else {
      tips.push('🧊 Extreme cold — avoid long exposure; risk of frostbite.');
      tips.push('⚠️ Emergency kit and plan recommended for prolonged exposure.');
      tips.push('🐕 Ensure pets and plants kept warm');
    }
    return tips;
  }

  function renderTips(t){
    const list = tipsForTemp(t);
    dynamic.innerHTML = '';
    list.forEach((s, idx)=>{
      const box = document.createElement('div');
      box.className = idx % 2 === 0 ? 'tip-card' : 'tip-card alt';
      const p = document.createElement('p');
      p.style.fontSize = '16px';
      p.style.lineHeight = '1.8';
      p.textContent = s;
      box.appendChild(p);
      dynamic.appendChild(box);
    });
  }

  // Check querystring for ?temp= value and auto-render
  (function(){
    try{
      const params = new URLSearchParams(location.search);
      const t = params.get('temp');
      if(t !== null){
        const v = Number(t);
        if(!Number.isNaN(v)){
          window.currentTemp = v; // store for schedule page
          renderTips(v);
          // Update schedule button link with temp
          const scheduleBtn = document.getElementById('scheduleBtn');
          if(scheduleBtn) scheduleBtn.href = `schedule.html?temp=${Math.round(v)}`;
          return;
        }
      }
      // No temp provided — show default message
    }catch(e){
      console.error(e);
    }
  })();
})();
