// js/components/budget.js
const Budget = {
  donutInst: null,
  barInst: null,
  catColors: { transport:'#c9a84c', accommodation:'#4daaa0', food:'#8b7dd8', activities:'#e0725a', misc:'#6db8d4' },
  catIcons:  { transport:'✈', accommodation:'🏨', food:'🍽', activities:'🎭', misc:'🛍' },

  render() {
    const trip    = Storage.getCurrentTrip();
    const budget  = trip?.budget || 28400;
    const split   = trip?.split  || Optimizer.splitBudget(budget);
    const expenses= Storage.getExpenses(trip?.id || 0);
    const spent   = expenses.reduce((s,e) => s + (e.amount||0), 0);
    const pct     = Math.min(100, Math.round(spent / budget * 100));
    const remaining = budget - spent;

    return `
    <div class="stats-row mb3">
      <div class="stat-card"><div class="stat-lbl">Total budget</div><div class="stat-val">₹${(budget/1000).toFixed(1)}k</div><div class="stat-sub">set limit</div></div>
      <div class="stat-card"><div class="stat-lbl">Planned spend</div><div class="stat-val">₹${(budget/1000).toFixed(1)}k</div><div class="stat-sub">AI estimate</div></div>
      <div class="stat-card"><div class="stat-lbl">Actual spent</div><div class="stat-val" style="${spent>budget?'color:var(--coral)':''}">₹${(spent/1000).toFixed(1)}k</div><div class="stat-sub">${pct}% of budget</div></div>
      <div class="stat-card"><div class="stat-lbl">Remaining</div><div class="stat-val" style="${remaining<0?'color:var(--coral)':'color:var(--teal)'}">₹${(Math.abs(remaining)/1000).toFixed(1)}k</div><div class="stat-sub">${remaining<0?'over budget':'left'}</div></div>
    </div>

    <div class="g2 mb3" style="align-items:start;">
      <div class="card">
        <div class="card-hd"><span class="card-serif">Spend breakdown</span></div>
        <div class="budget-ov">
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${Object.entries(split).map(([k,v]) => `
              <div class="bcat-bar">
                <div class="bcat-row">
                  <span style="display:flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;border-radius:50%;background:${this.catColors[k]};flex-shrink:0;display:inline-block;"></span>${this.catIcons[k]} ${k.charAt(0).toUpperCase()+k.slice(1)}</span>
                  <span style="font-family:var(--mono);font-weight:500;">₹${v.toLocaleString()}</span>
                </div>
                <div class="bcat-track"><div class="bcat-fill" style="width:${Math.round(v/budget*100)}%;background:${this.catColors[k]};"></div></div>
                <div class="bcat-detail">${Math.round(v/budget*100)}% of budget</div>
              </div>`).join('')}
          </div>
          <div class="donut-wrap">
            <div class="donut"><canvas id="donutChart"></canvas><div class="donut-lbl"><div class="donut-pct">${pct}%</div><div class="donut-sub">used</div></div></div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-hd"><span class="card-title">Daily spend tracker</span></div>
        <div style="position:relative;height:180px;margin-bottom:16px;"><canvas id="dayChart"></canvas></div>
        <div class="hr"></div>
        <div class="card-hd" style="margin-bottom:12px;"><span class="card-title">Log an expense</span></div>
        <div class="exp-form">
          <div class="frow mb2">
            <div class="field"><label class="field-label">Description</label><input type="text" id="expName" placeholder="e.g. Lunch at beach shack"></div>
            <div class="field"><label class="field-label">Amount (₹)</label><input type="number" id="expAmt" placeholder="0" min="0"></div>
          </div>
          <div class="frow mb2">
            <div class="field">
              <label class="field-label">Category</label>
              <select id="expCat">
                <option value="transport">✈ Transport</option>
                <option value="accommodation">🏨 Accommodation</option>
                <option value="food" selected>🍽 Food & Dining</option>
                <option value="activities">🎭 Activities</option>
                <option value="misc">🛍 Misc</option>
              </select>
            </div>
            <div class="field"><label class="field-label">Date</label><input type="date" id="expDate" value="${new Date().toISOString().split('T')[0]}"></div>
          </div>
          <button class="btn btn-pri btn-full" onclick="Budget.addExpense()">+ Add expense</button>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-hd"><span class="card-title">Expense log</span><span class="badge b-muted">${expenses.length} entries</span></div>
      ${expenses.length === 0
        ? `<div class="empty"><div class="empty-icon">💰</div><div class="empty-title">No expenses yet</div><div class="empty-sub">Log your first expense above</div></div>`
        : `<div class="exp-list">${expenses.map(e => `
          <div class="exp-item">
            <span class="exp-icon">${this.catIcons[e.cat]||'💳'}</span>
            <div style="flex:1;"><div class="exp-name">${e.name}</div><div class="exp-cat">${e.cat} · ${e.date}</div></div>
            <span class="exp-amt">₹${(e.amount||0).toLocaleString()}</span>
            <button class="exp-del" onclick="Budget.deleteExpense(${e.id})">✕</button>
          </div>`).join('')}</div>`}
    </div>`;
  },

  addExpense() {
    const name = document.getElementById('expName')?.value?.trim();
    const amt  = parseFloat(document.getElementById('expAmt')?.value || 0);
    const cat  = document.getElementById('expCat')?.value || 'misc';
    const date = document.getElementById('expDate')?.value;
    if (!name) { App.toast('Please enter a description', 'error'); return; }
    if (!amt || amt <= 0) { App.toast('Please enter a valid amount', 'error'); return; }
    const trip = Storage.getCurrentTrip();
    Storage.addExpense(trip?.id || 0, { name, amount: amt, cat, date });
    App.toast(`₹${amt.toLocaleString()} logged for ${name}`, 'success');
    App.navigate('budget');
  },

  deleteExpense(id) {
    const trip = Storage.getCurrentTrip();
    Storage.deleteExpense(trip?.id || 0, id);
    App.navigate('budget');
    App.toast('Expense removed', 'info');
  },

  initCharts() {
    const trip   = Storage.getCurrentTrip();
    const budget = trip?.budget || 28400;
    const split  = trip?.split  || Optimizer.splitBudget(budget);

    // Donut
    const dc = document.getElementById('donutChart');
    if (dc) {
      if (this.donutInst) this.donutInst.destroy();
      this.donutInst = new Chart(dc, {
        type: 'doughnut',
        data: { labels: Object.keys(split), datasets: [{ data: Object.values(split), backgroundColor: Object.values(this.catColors), borderWidth: 0 }] },
        options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, cutout:'70%' }
      });
    }

    // Daily bar
    const bc = document.getElementById('dayChart');
    const days = (ITINERARIES[trip?.dest]||ITINERARIES.default).days.length;
    const dailyData = Array.from({length: days}, (_,i) => {
      const base = budget / days;
      if (i === 0) return Math.round(base * 1.8); // first day higher (transport)
      return Math.round(base * (0.6 + Math.random() * 0.5));
    });
    if (bc) {
      if (this.barInst) this.barInst.destroy();
      this.barInst = new Chart(bc, {
        type: 'bar',
        data: {
          labels: Array.from({length: days}, (_,i) => `Day ${i+1}`),
          datasets: [{
            label: 'Spend (₹)', data: dailyData,
            backgroundColor: dailyData.map(v => v > budget/days * 1.3 ? 'rgba(224,114,90,.7)' : 'rgba(201,168,76,.7)'),
            borderRadius: 4,
          }]
        },
        options: {
          responsive:true, maintainAspectRatio:false,
          plugins:{ legend:{display:false} },
          scales: {
            y:{ticks:{font:{size:10},color:'#524d62',callback:v=>'₹'+Math.round(v/1000)+'k'},grid:{color:'rgba(255,255,255,.05)'}},
            x:{ticks:{font:{size:10},color:'#524d62'},grid:{display:false}}
          }
        }
      });
    }
  }
};
