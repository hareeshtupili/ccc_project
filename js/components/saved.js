// js/components/saved.js
const Saved = {
  render() {
    const trips = Storage.getTrips();
    return `
    <div class="card-hd mb3">
      <span class="card-serif">My saved trips</span>
      <button class="btn btn-pri btn-sm" onclick="App.navigate('plan')">+ Plan new trip</button>
    </div>
    ${trips.length === 0
      ? `<div class="card"><div class="empty"><div class="empty-icon">🌍</div>
          <div class="empty-title">No trips saved yet</div>
          <div class="empty-sub" style="margin-bottom:16px;">Start planning your first adventure</div>
          <button class="btn btn-pri" onclick="App.navigate('plan')">Plan a trip →</button>
        </div></div>`
      : `<div class="saved-grid">
          ${trips.map(t => this.renderCard(t)).join('')}
         </div>`}`;
  },

  renderCard(t) {
    const dest = t.dest_data || DESTINATIONS[0];
    return `
    <div class="saved-card">
      <div class="saved-img">${dest.emoji || dest.flag || '🗺'}</div>
      <div class="saved-body">
        <div class="saved-dest">${dest.name || t.to}</div>
        <div class="saved-dates">${t.dep || '—'} → ${t.ret || '—'}</div>
        <div class="saved-tags">
          ${(t.prefs||[]).slice(0,3).map(p=>`<span class="badge b-muted">${p}</span>`).join('')}
        </div>
        <div class="saved-stats">
          <div class="saved-stat"><strong>${t.days||'?'}</strong> days</div>
          <div class="saved-stat"><strong>₹${t.budget ? Math.round(t.budget/1000)+'k' : '?'}</strong> budget</div>
          <div class="saved-stat"><strong>${t.travellers||'—'}</strong></div>
        </div>
        <div style="display:flex;gap:8px;margin-top:12px;">
          <button class="btn btn-ghost btn-sm" style="flex:1;" onclick="Saved.load(${t.id})">Load trip</button>
          <button class="btn btn-danger btn-sm" onclick="Saved.delete(${t.id})">✕</button>
        </div>
      </div>
    </div>`;
  },

  load(id) {
    const trip = Storage.getTrips().find(t => t.id === id);
    if (!trip) return;
    Storage.setCurrentTrip(trip);
    App.navigate('itinerary');
    App.toast(`✈ Loaded trip to ${trip.dest_data?.name || trip.to}`, 'success');
  },

  delete(id) {
    if (!confirm('Delete this trip?')) return;
    Storage.deleteTrip(id);
    App.navigate('saved');
    App.toast('Trip deleted', 'info');
  }
};
