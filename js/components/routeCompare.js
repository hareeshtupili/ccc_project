// js/components/routeCompare.js
const RouteCompare = {
  selected: 'flight',
  chartInst: null,

  render() {
    const trip   = Storage.getCurrentTrip();
    const destId = trip?.dest || 'goa';
    const routes = Optimizer.rankRoutes(ROUTE_MODES[destId] || ROUTE_MODES.goa);
    return `
    <div style="font-size:13px;color:var(--t2);margin-bottom:16px;">
      AI evaluated ${routes.length * 3} route combinations. Ranked by composite score (cost × time × experience × comfort × flexibility).
    </div>

    <div class="g2 mb3" style="align-items:start;">
      <div>
        ${routes.map(r => this.renderRoute(r)).join('')}
      </div>
      <div class="card" style="position:sticky;top:80px;">
        <div class="card-hd"><span class="card-title">Comparison radar</span></div>
        <div style="position:relative;height:220px;">
          <canvas id="radarChart"></canvas>
        </div>
        <div class="card-hd" style="margin-top:16px;margin-bottom:0;">
          <span class="card-title">Selected route details</span>
        </div>
        <div id="selectedDetail" style="margin-top:12px;font-size:13px;color:var(--t2);">
          Click a route to see full details.
        </div>
      </div>
    </div>

    <div class="card mb3">
      <div class="card-hd"><span class="card-serif">Cost breakdown by mode</span><span class="badge b-gold">2 people</span></div>
      <div style="position:relative;height:180px;"><canvas id="costChart"></canvas></div>
    </div>`;
  },

  renderRoute(r) {
    const colors = { Speed:'#8b7dd8', Cost:'#4daaa0', Comfort:'#c9a84c', Flexibility:'#e0725a', Experience:'#6db8d4' };
    return `
    <div class="route-opt${r.rec?' rec':''}${this.selected===r.id?' sel':''}" onclick="RouteCompare.select('${r.id}')">
      ${r.rec ? '<div class="rec-tag">Best value</div>' : ''}
      <div class="rt-top">
        <div class="rt-icon">${r.icon}</div>
        <div><div class="rt-name">${r.name}</div><div class="rt-sub">${r.sub}</div></div>
        <span class="badge ${r.rank===1?'b-teal':r.rank===2?'b-gold':'b-muted'}" style="margin-left:auto;">${r.score}</span>
      </div>
      <div class="rt-stats mb1">
        <div class="rt-stat">⏱ <strong>${r.duration}</strong></div>
        <div class="rt-stat">💰 <strong>₹${r.cost_per.toLocaleString()}/person</strong></div>
        <div class="rt-stat">🏆 <strong>Rank #${r.rank}</strong></div>
      </div>
      <div class="score-bars">
        ${Object.entries(r.bars).map(([k,v]) => `
          <div class="sb-row">
            <span class="sb-lbl">${k}</span>
            <div class="sb-track"><div class="sb-fill" style="width:${v}%;background:${colors[k]||'var(--gold)'};"></div></div>
            <span class="sb-val">${v}</span>
          </div>`).join('')}
      </div>
    </div>`;
  },

  select(id) {
    this.selected = id;
    const trip   = Storage.getCurrentTrip();
    const destId = trip?.dest || 'goa';
    const routes = Optimizer.rankRoutes(ROUTE_MODES[destId] || ROUTE_MODES.goa);
    const r = routes.find(x => x.id === id);
    // Re-render route list
    const container = document.querySelector('.g2 > div:first-child');
    if (container) container.innerHTML = routes.map(x => this.renderRoute(x)).join('');
    // Update detail panel
    const det = document.getElementById('selectedDetail');
    if (det && r) det.innerHTML = `
      <div style="font-weight:600;color:var(--t1);font-size:15px;margin-bottom:8px;">${r.icon} ${r.name}</div>
      <div style="margin-bottom:6px;">${r.sub}</div>
      <div style="margin-bottom:6px;">Travel time: <strong style="color:var(--t1);">${r.duration}</strong></div>
      <div style="margin-bottom:6px;">Cost per person: <strong style="color:var(--gold);font-family:var(--mono);">₹${r.cost_per.toLocaleString()}</strong></div>
      <div style="margin-bottom:12px;">Composite score: <strong style="color:var(--teal);">${r.score} / 100</strong></div>
      <button class="btn btn-pri btn-sm btn-full" onclick="App.toast('Route saved to your trip!','success')">Save this route</button>`;
    App.toast(`${r?.icon} ${r?.name} selected`, 'info');
  },

  initCharts() {
    const trip   = Storage.getCurrentTrip();
    const destId = trip?.dest || 'goa';
    const routes = Optimizer.rankRoutes(ROUTE_MODES[destId] || ROUTE_MODES.goa).slice(0, 3);

    // Radar chart
    const rc = document.getElementById('radarChart');
    if (rc) {
      if (this.chartInst) this.chartInst.destroy();
      this.chartInst = new Chart(rc, {
        type: 'radar',
        data: {
          labels: ['Speed','Cost','Comfort','Flex','Experience'],
          datasets: routes.map((r, i) => ({
            label: r.name,
            data: Object.values(r.bars),
            borderColor: ['#c9a84c','#4daaa0','#8b7dd8'][i],
            backgroundColor: ['rgba(201,168,76,.1)','rgba(77,170,160,.1)','rgba(139,125,216,.1)'][i],
            pointBackgroundColor: ['#c9a84c','#4daaa0','#8b7dd8'][i],
            borderWidth: 1.5, pointRadius: 3,
          }))
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { r: { min:0, max:100, ticks:{font:{size:9},color:'#524d62',stepSize:25}, grid:{color:'rgba(255,255,255,.07)'}, pointLabels:{font:{size:10},color:'#887f99'} } }
        }
      });
    }

    // Cost chart
    const cc = document.getElementById('costChart');
    if (cc) {
      new Chart(cc, {
        type: 'bar',
        data: {
          labels: routes.map(r => r.icon + ' ' + r.name.split(' ')[0]),
          datasets: [{
            label: 'Cost per person (₹)',
            data: routes.map(r => r.cost_per),
            backgroundColor: ['rgba(201,168,76,.7)','rgba(77,170,160,.7)','rgba(139,125,216,.7)'],
            borderRadius: 6,
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { ticks:{font:{size:10},color:'#524d62',callback:v=>'₹'+v.toLocaleString()}, grid:{color:'rgba(255,255,255,.05)'}},
            x: { ticks:{font:{size:11},color:'#524d62'}, grid:{display:false} }
          }
        }
      });
    }
  }
};
