// js/utils/storage.js
const Storage = {
  KEY_TRIPS:    'voyagr_trips',
  KEY_EXPENSES: 'voyagr_expenses',
  KEY_PACKING:  'voyagr_packing',
  KEY_CURRENT:  'voyagr_current',

  get(key) {
    try { return JSON.parse(localStorage.getItem(key)) || null; }
    catch { return null; }
  },
  set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch { return false; }
  },
  remove(key) { localStorage.removeItem(key); },

  // Trips
  getTrips() { return this.get(this.KEY_TRIPS) || []; },
  saveTrip(trip) {
    const trips = this.getTrips();
    const idx = trips.findIndex(t => t.id === trip.id);
    if (idx >= 0) trips[idx] = trip; else trips.unshift({ ...trip, id: Date.now() });
    this.set(this.KEY_TRIPS, trips);
    return trip;
  },
  deleteTrip(id) {
    this.set(this.KEY_TRIPS, this.getTrips().filter(t => t.id !== id));
  },

  // Expenses per trip
  getExpenses(tripId) { return (this.get(this.KEY_EXPENSES) || {})[tripId] || []; },
  addExpense(tripId, exp) {
    const all = this.get(this.KEY_EXPENSES) || {};
    if (!all[tripId]) all[tripId] = [];
    all[tripId].unshift({ ...exp, id: Date.now() });
    this.set(this.KEY_EXPENSES, all);
  },
  deleteExpense(tripId, expId) {
    const all = this.get(this.KEY_EXPENSES) || {};
    if (all[tripId]) all[tripId] = all[tripId].filter(e => e.id !== expId);
    this.set(this.KEY_EXPENSES, all);
  },

  // Packing
  getPackingState(tripId) { return (this.get(this.KEY_PACKING) || {})[tripId] || {}; },
  togglePackItem(tripId, key) {
    const all = this.get(this.KEY_PACKING) || {};
    if (!all[tripId]) all[tripId] = {};
    all[tripId][key] = !all[tripId][key];
    this.set(this.KEY_PACKING, all);
    return all[tripId][key];
  },

  // Current active trip
  getCurrentTrip() { return this.get(this.KEY_CURRENT); },
  setCurrentTrip(trip) { this.set(this.KEY_CURRENT, trip); },
};
