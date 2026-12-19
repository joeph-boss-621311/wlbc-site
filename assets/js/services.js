(async function(){ const {db,h}=window.WLBC; const today=new Date().getDay();
  const weekly=await db.getWeekly();
  document.getElementById('weekly').innerHTML=weekly.map(w=>{const t=w.day_of_week===today;const time=w.start_time?w.start_time+(w.end_time?' – '+w.end_time:''):'';
  return `<div class="day${t?' today':''}">${t?'<span class="badge">Today</span>':''}<div class="d">${h.DAYS[w.day_of_week]}</div><h4>${h.esc(w.name)}</h4><div class="t">${h.esc(time)}</div></div>`;}).join('');
})();
