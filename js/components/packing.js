// js/components/packing.js
const Packing = {
  render() {
    const trip = Storage.getCurrentTrip();
    const dest = trip?.dest_data || DESTINATIONS[0];
    const cat  = dest.category?.toLowerCase() || 'beach';
    const type = cat.includes('beach') ? 'beach' : cat.includes('hill') || cat.includes('mount') ? 'hills' : 'beach';
    const list = PACKING_LISTS[type] || PACKING_LISTS.beach;
    const state= Storage.getPackingState(trip?.id || 0);
    const total= Object.values(list).flat().length;
    const done = Object.values(state).filter(Boolean).length;

    return `
    <div class="stats-row mb3">
      <div class="stat-card"><div class="stat-lbl">Total items</div><div class="stat-val">${total}</div><div class="stat-sub">to pack</div></div>
      <div class="stat-card"><div class="stat-lbl">Packed</div><div class="stat-val" style="color:var(--teal);">${done}</div><div class="stat-sub">items checked</div></div>
      <div class="stat-card"><div class="stat-lbl">Remaining</div><div class="stat-val">${total-done}</div><div class="stat-sub">items left</div></div>
      <div class="stat-card"><div class="stat-lbl">Progress</div><div class="stat-val">${Math.round(done/total*100)||0}%</div><div class="stat-sub">complete</div></div>
    </div>

    <div style="margin-bottom:16px;">
      <div class="prog"><div class="prog-fill" style="width:${Math.round(done/total*100)||0}%;background:var(--teal);"></div></div>
    </div>

    <div class="g2 mb3">
      <div class="card" style="grid-column:1/-1;">
        <div class="card-hd">
          <span class="card-serif">${dest.flag} Packing list — ${dest.name} ${type} trip</span>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-sec btn-sm" onclick="Packing.checkAll()">Check all</button>
            <button class="btn btn-sec btn-sm" onclick="Packing.clearAll()">Clear all</button>
          </div>
        </div>
        ${Object.entries(list).map(([section, items]) => {
          const secDone = items.filter((_,i) => state[`${section}_${i}`]).length;
          return `
          <div class="pack-sec">
            <div class="pack-sec-hd">
              <span class="pack-sec-title">
                ${this.sectionIcon(section)} ${section}
              </span>
              <span class="pack-cnt">${secDone}/${items.length}</span>
            </div>
            <div class="pack-grid">
              ${items.map((item,i) => {
                const key = `${section}_${i}`;
                const chk = state[key] || false;
                return `<div class="pack-item${chk?' chk':''}" onclick="Packing.toggle('${key}',this)" id="pi-${key.replace(/\s/g,'_')}">
                  <div class="pack-cb"></div>
                  <div class="pack-txt">${item.l}</div>
                  <span class="pack-pri">${item.p||''}</span>
                </div>`;
              }).join('')}
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>

    <div class="card">
      <div class="card-hd"><span class="card-title">Priority legend</span></div>
      <div style="display:flex;gap:16px;font-size:12px;color:var(--t2);">
        <span>🔴 Must-have</span><span>🟡 Recommended</span><span>🟢 Nice to have</span>
      </div>
    </div>`;
  },

  sectionIcon(s) {
    const m = { Clothing:'👕', 'Beach Essentials':'🏖', 'Trekking':'🥾', 'Tech & Gadgets':'📱', 'Documents & Finance':'📋', 'Health & Hygiene':'💊', Health:'💊' };
    return m[s] || '📦';
  },

  toggle(key, el) {
    const trip = Storage.getCurrentTrip();
    const checked = Storage.togglePackItem(trip?.id || 0, key);
    el.classList.toggle('chk', checked);
    // Update stats without full re-render
    const state = Storage.getPackingState(trip?.id || 0);
    const done  = Object.values(state).filter(Boolean).length;
    const total = document.querySelectorAll('.pack-item').length;
    const fill  = document.querySelector('.prog-fill');
    if (fill) fill.style.width = Math.round(done/total*100) + '%';
    // Update stat cards
    const cards = document.querySelectorAll('.stat-val');
    if (cards[1]) cards[1].textContent = done;
    if (cards[2]) cards[2].textContent = total - done;
    if (cards[3]) cards[3].textContent = Math.round(done/total*100) + '%';
  },

  checkAll() {
    document.querySelectorAll('.pack-item:not(.chk)').forEach(el => {
      const match = el.id.replace('pi-','').replace(/_/g,' ');
      const key = match; // simplified
      el.classList.add('chk');
    });
    App.toast('All items checked!', 'success');
  },

  clearAll() {
    const trip = Storage.getCurrentTrip();
    Storage.set(Storage.KEY_PACKING, {});
    App.navigate('packing');
    App.toast('Checklist reset', 'info');
  }
};
