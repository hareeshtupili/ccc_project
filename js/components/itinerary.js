// js/components/itinerary.js
const Itinerary = {
  currentDay: 0,
  chartInst: null,

  render() {
    const trip = Storage.getCurrentTrip();
    const dest = trip?.dest_data || DESTINATIONS[0];
    const itin = ITINERARIES[trip?.dest] || ITINERARIES.default;
    const s    = itin.summary;
    return `
    <div class="stats-row">
      <div class="stat-card"><div class="stat-lbl">Duration</div><div class="stat-val">${s.days}</div><div class="stat-sub">nights · ${s.days+1} days</div></div>
      <div class="stat-card"><div class="stat-lbl">Distance</div><div class="stat-val">${s.distance}</div><div class="stat-sub">round trip</div></div>
      <div class="stat-card"><div class="stat-lbl">Total cost</div><div class="stat-val">${trip ? '₹'+Math.round(trip.budget/1000)+'k' : s.cost}</div><div class="stat-sub">for ${trip?.travellers || '2'} people</div></div>
      <div class="stat-card"><div class="stat-lbl">AI score</div><div class="stat-val">${s.score}</div><div class="stat-sub">/ 100 optimal</div></div>
      <div class="stat-card"><div class="stat-lbl">Destination</div><div class="stat-val">${dest.emoji||'🗺'}</div><div class="stat-sub">${dest.name}</div></div>
    </div>

    <div class="g2 mb3">
      <div class="card" style="grid-column:1/-1;">
        <div class="card-hd">
          <span class="card-serif">${dest.flag} ${dest.name} — Day-by-Day Plan</span>
          <button class="btn btn-ghost btn-sm" onclick="Itinerary.exportPDF()">📄 Export PDF</button>
        </div>
        <div class="day-strip" id="dayStrip">
          ${itin.days.map((d,i)=>`<div class="day-tab${i===0?' active':''}" onclick="Itinerary.showDay(${i},this)">${d.label}</div>`).join('')}
        </div>
        <div class="timeline" id="timelineContent">${this.renderDay(itin.days[0])}</div>
      </div>
    </div>

    <div class="g2 mb3">
      <div class="card">
        <div class="card-hd"><span class="card-title">Weather forecast · ${dest.name}</span><span class="badge b-teal">7 days</span></div>
        <div class="wx-strip">
          ${(dest.weather||[]).map((w,i)=>`
            <div class="wx-day${i===0?' today':''}">
              <div class="wx-d">${w.d}</div>
              <div class="wx-i">${w.i}</div>
              <div class="wx-t">${w.t}°</div>
              <div class="wx-c">${w.c}</div>
            </div>`).join('')}
        </div>
      </div>
      <div class="card">
        <div class="card-hd"><span class="card-title">Highlights to visit</span><span class="badge b-gold">${dest.name}</span></div>
        ${(dest.highlights||[]).map((h,i)=>`
          <div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--border)${i===dest.highlights.length-1?';border:none':''};">
            <span style="width:22px;height:22px;background:var(--gold-d);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--gold);flex-shrink:0;">${i+1}</span>
            <span style="font-size:13px;color:var(--t1);">${h}</span>
          </div>`).join('')}
      </div>
    </div>

    <div class="card mb3">
      <div class="card-hd"><span class="card-title">Local tips — AI curated</span><span class="badge b-lav">Insider knowledge</span></div>
      ${(dest.tips||[]).map(t=>`
        <div class="tip-item">
          <div class="tip-ico" style="background:${t.bg||'var(--bg-e)'};">${t.ico}</div>
          <div class="tip-body"><div class="tip-title">${t.title}</div><div class="tip-text">${t.text}</div></div>
        </div>`).join('')}
    </div>

    <div class="card">
      <div class="card-hd"><span class="card-title">Emergency contacts · ${dest.name}</span><span class="badge b-coral">Important</span></div>
      <div class="g2">
        ${Object.entries(dest.emergency||{}).map(([k,v])=>`
          <div style="padding:10px;background:var(--bg-e);border-radius:8px;">
            <div style="font-size:10px;color:var(--t3);text-transform:uppercase;letter-spacing:.07em;margin-bottom:4px;">${k}</div>
            <div style="font-size:13px;font-weight:500;color:var(--t1);font-family:var(--mono);">${v}</div>
          </div>`).join('')}
      </div>
    </div>`;
  },

  renderDay(day) {
    if (!day) return '<div class="empty"><div class="empty-icon">📅</div><div class="empty-title">No plan yet</div></div>';
    const typeMap = { tr:'Transport', fo:'Food & Drink', si:'Sightseeing', st:'Stay', ac:'Activity' };
    const clsMap  = { tr:'ty-tr dot-tr', fo:'ty-fo dot-fo', si:'ty-si dot-si', st:'ty-st dot-st', ac:'ty-ac dot-ac' };
    return day.items.map((item,i) => `
      <div class="t-item" style="animation-delay:${i*0.06}s">
        <div class="t-dot ${clsMap[item.type]?.split(' ')[1] || 'dot-si'}"></div>
        <div class="t-card">
          <div class="t-top">
            <span class="t-typebadge ${clsMap[item.type]?.split(' ')[0] || 'ty-si'}">${typeMap[item.type]||'Activity'}</span>
            <span class="t-name">${item.name}</span>
            <span class="t-time">${item.time}</span>
          </div>
          <div class="t-detail">${item.detail}</div>
          ${item.cost ? `<div class="t-cost">${item.cost}</div>` : ''}
          ${item.meta?.length ? `<div class="t-meta">${item.meta.map(m=>`<span class="t-meta-i">${m}</span>`).join('')}</div>` : ''}
        </div>
      </div>`).join('');
  },

  showDay(idx, el) {
    const trip = Storage.getCurrentTrip();
    const itin = ITINERARIES[trip?.dest] || ITINERARIES.default;
    document.querySelectorAll('.day-tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    const content = document.getElementById('timelineContent');
    if (content) { content.style.opacity = '0'; setTimeout(() => { content.innerHTML = this.renderDay(itin.days[idx]); content.style.opacity = '1'; content.style.transition = 'opacity .3s'; }, 150); }
  },

  exportPDF() { App.toast('PDF export would use browser print API in production', 'info'); }
};
