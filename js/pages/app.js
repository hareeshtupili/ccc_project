// js/pages/app.js
const App = {
  currentPage: 'plan',

  pages: {
    plan:    { label: 'Plan trip',      icon: '✈', component: 'TripForm',    afterRender: 'TripForm.init()' },
    itinerary:{ label: 'Itinerary',     icon: '📅', component: 'Itinerary',  afterRender: null },
    compare: { label: 'Route options',  icon: '🔀', component: 'RouteCompare',afterRender: 'RouteCompare.initCharts()' },
    budget:  { label: 'Budget',         icon: '💰', component: 'Budget',     afterRender: 'Budget.initCharts()' },
    packing: { label: 'Pack & prep',    icon: '🎒', component: 'Packing',    afterRender: null },
    saved:   { label: 'Saved trips',    icon: '🌍', component: 'Saved',      afterRender: null },
  },

  topbarTitles: {
    plan: 'Plan your trip',
    itinerary: 'Your itinerary',
    compare: 'Route comparison',
    budget: 'Budget tracker',
    packing: 'Packing checklist',
    saved: 'Saved trips',
  },

  renderShell() {
    const trip = Storage.getCurrentTrip();
    const dest = trip?.dest_data;
    return `
    <div class="app-layout">
      <header class="topbar">
        <a href="#" class="t-logo" onclick="return false;">
          <div class="t-mark">✈</div>
          <div class="t-brand">Voyagr</div>
        </a>
        <div class="t-sep"></div>
        <div class="t-title" id="topbarTitle">Plan your trip</div>
        <div style="display:flex;align-items:center;gap:10px;margin-left:auto;">
          <span class="t-badge">AI-Powered · OR-Tools</span>
          <div class="t-user" title="Profile" data-tip="Profile">👤</div>
        </div>
      </header>

      <nav class="sidebar" id="sidebar">
        <div class="sb-label">Navigation</div>
        ${Object.entries(this.pages).map(([id, p]) => `
          <div class="sb-link${id === this.currentPage ? ' active' : ''}" onclick="App.navigate('${id}')" id="nav-${id}">
            <span class="sb-icon">${p.icon}</span>
            <span class="sb-lbl">${p.label}</span>
          </div>`).join('')}

        ${trip ? `
        <div class="sb-label" style="margin-top:24px;">Current trip</div>
        <div class="sb-trip">
          <div class="sb-trip-lbl">Active</div>
          <div class="sb-trip-name">${dest?.flag || '✈'} ${dest?.name || trip.to}</div>
          <div class="sb-trip-meta">${trip.dep || '—'} · ${trip.days || '?'} days</div>
          <div class="sb-trip-prog"><div class="sb-trip-fill" style="width:40%;"></div></div>
        </div>` : ''}
      </nav>

      <main class="content" id="content">
        <div class="page-hd">
          <div id="pageTitleArea"></div>
        </div>
        <div id="pageContent"></div>
      </main>
    </div>`;
  },

  navigate(page) {
    if (!this.pages[page]) return;
    this.currentPage = page;
    // Update sidebar
    document.querySelectorAll('.sb-link').forEach(el => el.classList.remove('active'));
    const navEl = document.getElementById('nav-' + page);
    if (navEl) navEl.classList.add('active');
    // Update topbar
    const tt = document.getElementById('topbarTitle');
    if (tt) tt.textContent = this.topbarTitles[page] || page;
    // Render page
    this.renderPage(page);
    // Scroll top
    const content = document.getElementById('content');
    if (content) content.scrollTop = 0;
  },

  renderPage(page) {
    const pageContent = document.getElementById('pageContent');
    const p = this.pages[page];
    if (!pageContent || !p) return;
    const comp = window[p.component];
    if (!comp) return;
    pageContent.innerHTML = `<div class="fade-in">${comp.render()}</div>`;
    if (p.afterRender) { setTimeout(() => { try { eval(p.afterRender); } catch(e){} }, 80); }
  },

  toast(msg, type = 'info') {
    const tc = document.getElementById('toastContainer');
    if (!tc) return;
    const icons = { success:'✅', error:'❌', info:'ℹ️' };
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span>${icons[type]||'ℹ️'}</span><span>${msg}</span>`;
    tc.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(8px)'; el.style.transition = 'all .3s'; setTimeout(() => el.remove(), 300); }, 3500);
  },

  init() {
    const app = document.getElementById('app');
    if (!app) return;
    app.innerHTML = this.renderShell();
    this.navigate('plan');
  }
};
