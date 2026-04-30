// js/components/tripForm.js
const TripForm = {
  selectedPrefs: new Set(['beaches','local_food','photography']),

  render() {
    return `
    <div class="hero-card mb3">
      <div class="hero-title">Plan your <em>perfect</em> journey</div>
      <div class="hero-sub">Our AI optimizer finds the best routes, times, and experiences tailored to your style and budget.</div>

      <div class="sec-lbl">Where are you going?</div>
      <div class="origin-row mb2">
        <div class="field suggest-wrap" id="fromWrap">
          <label class="field-label">From</label>
          <input type="text" id="fromInput" placeholder="Origin city" value="Hyderabad, India" autocomplete="off">
          <div class="suggest-drop" id="fromDrop"></div>
        </div>
        <button class="swap-btn" onclick="TripForm.swap()" title="Swap origin and destination">⇄</button>
        <div class="field suggest-wrap" id="toWrap">
          <label class="field-label">To</label>
          <input type="text" id="toInput" placeholder="Destination" autocomplete="off">
          <div class="suggest-drop" id="toDrop"></div>
        </div>
      </div>

      <div class="frow mb2">
        <div class="field">
          <label class="field-label">Departure date</label>
          <input type="date" id="depDate" value="${this.defaultDate(7)}">
        </div>
        <div class="field">
          <label class="field-label">Return date</label>
          <input type="date" id="retDate" value="${this.defaultDate(12)}">
        </div>
        <div class="field">
          <label class="field-label">Travellers</label>
          <select id="travellers">
            <option value="solo">Solo</option>
            <option value="couple" selected>2 Adults</option>
            <option value="family">Family (2+2)</option>
            <option value="group">Group (5+)</option>
          </select>
        </div>
        <div class="field">
          <label class="field-label">Budget style</label>
          <select id="budgetStyle">
            <option value="budget">Budget (₹)</option>
            <option value="mid" selected>Mid-range (₹₹)</option>
            <option value="comfort">Comfort (₹₹₹)</option>
            <option value="luxury">Luxury (₹₹₹₹)</option>
          </select>
        </div>
      </div>

      <div class="sec-lbl">Travel style <span style="color:var(--t3);text-transform:none;font-size:11px;">(pick all that apply)</span></div>
      <div class="chips mb3" id="prefChips">
        ${[
          {id:'beaches',l:'🏖 Beaches'},{id:'heritage',l:'🏛 Heritage'},{id:'local_food',l:'🍛 Local food'},
          {id:'adventure',l:'🧗 Adventure'},{id:'nightlife',l:'🌙 Nightlife'},{id:'photography',l:'📷 Photography'},
          {id:'wellness',l:'🧘 Wellness'},{id:'offbeat',l:'🗺 Offbeat'},{id:'shopping',l:'🛍 Shopping'},
          {id:'wildlife',l:'🦒 Wildlife'}
        ].map(p => `<div class="chip ${this.selectedPrefs.has(p.id)?'on':''}" onclick="TripForm.togglePref('${p.id}',this)">${p.l}</div>`).join('')}
      </div>

      <button class="btn btn-pri btn-lg btn-full" onclick="TripForm.generate()" id="genBtn">
        ✈ Generate optimal itinerary
      </button>
    </div>

    <div class="sec-lbl">Popular routes from Hyderabad</div>
    <div class="popular-grid">
      ${DESTINATIONS.map(d => `
        <div class="pop-card" onclick="TripForm.selectDest('${d.id}')">
          <div class="pop-score">${d.score} ★</div>
          <div class="pop-flag">${d.flag}</div>
          <div class="pop-name">${d.name}</div>
          <div class="pop-meta">${d.avg_days} days · ₹${(d.avg_budget/1000).toFixed(0)}k avg · ${d.category}</div>
        </div>
      `).join('')}
    </div>`;
  },

  init() {
    this.bindSuggest('fromInput', 'fromDrop');
    this.bindSuggest('toInput', 'toDrop');
  },

  bindSuggest(inputId, dropId) {
    const input = document.getElementById(inputId);
    const drop  = document.getElementById(dropId);
    if (!input || !drop) return;
    input.addEventListener('input', () => {
      const q = input.value.toLowerCase().trim();
      if (q.length < 2) { drop.classList.remove('open'); return; }
      const results = DESTINATIONS.filter(d =>
        d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q)
      );
      if (!results.length) { drop.classList.remove('open'); return; }
      drop.innerHTML = results.map(d => `
        <div class="suggest-item" onclick="TripForm.pickSuggest('${inputId}','${d.id}')">
          <span class="suggest-flag">${d.flag}</span>
          <div><div class="suggest-name">${d.name}</div><div class="suggest-meta">${d.country} · ${d.category}</div></div>
        </div>`).join('');
      drop.classList.add('open');
    });
    document.addEventListener('click', e => {
      if (!input.contains(e.target) && !drop.contains(e.target)) drop.classList.remove('open');
    });
  },

  pickSuggest(inputId, destId) {
    const d = DESTINATIONS.find(x => x.id === destId);
    if (!d) return;
    document.getElementById(inputId).value = `${d.name}, ${d.country}`;
    if (inputId === 'toInput') this._selectedDest = destId;
    document.getElementById(inputId === 'fromInput' ? 'fromDrop' : 'toDrop').classList.remove('open');
  },

  selectDest(id) {
    const d = DESTINATIONS.find(x => x.id === id);
    if (!d) return;
    const input = document.getElementById('toInput');
    if (input) { input.value = `${d.name}, ${d.country}`; this._selectedDest = id; }
    App.toast(`${d.flag} ${d.name} selected as destination`, 'info');
  },

  togglePref(id, el) {
    if (this.selectedPrefs.has(id)) this.selectedPrefs.delete(id);
    else this.selectedPrefs.add(id);
    el.classList.toggle('on');
  },

  swap() {
    const from = document.getElementById('fromInput');
    const to   = document.getElementById('toInput');
    if (!from || !to) return;
    [from.value, to.value] = [to.value, from.value];
    App.toast('Origin and destination swapped', 'info');
  },

  defaultDate(offset) {
    const d = new Date(); d.setDate(d.getDate() + offset);
    return d.toISOString().split('T')[0];
  },

  gather() {
    return {
      from:       document.getElementById('fromInput')?.value || 'Hyderabad',
      to:         document.getElementById('toInput')?.value || '',
      dest:       this._selectedDest || this.detectDest(),
      dep:        document.getElementById('depDate')?.value,
      ret:        document.getElementById('retDate')?.value,
      travellers: document.getElementById('travellers')?.value || 'couple',
      style:      document.getElementById('budgetStyle')?.value || 'mid',
      prefs:      [...this.selectedPrefs],
    };
  },

  detectDest() {
    const val = (document.getElementById('toInput')?.value || '').toLowerCase();
    return DESTINATIONS.find(d => val.includes(d.name.toLowerCase()))?.id || 'goa';
  },

  generate() {
    const data = this.gather();
    if (!data.to) { App.toast('Please enter a destination', 'error'); return; }
    const btn = document.getElementById('genBtn');
    btn.textContent = '⏳ Optimizing routes…'; btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✈ Generate optimal itinerary'; btn.disabled = false;
      const dest = DESTINATIONS.find(d => d.id === data.dest) || DESTINATIONS[0];
      const days = Math.max(1, Math.ceil((new Date(data.ret) - new Date(data.dep)) / 86400000));
      const budget = Optimizer.estimateBudget(data.dest, days, data.travellers, data.style);
      const trip = {
        id: Date.now(), ...data, dest_data: dest, days, budget,
        split: Optimizer.splitBudget(budget),
        created: new Date().toLocaleDateString()
      };
      Storage.setCurrentTrip(trip);
      Storage.saveTrip(trip);
      App.navigate('itinerary');
      App.toast(`✈ Itinerary to ${dest.name} ready!`, 'success');
    }, 1400);
  }
};
