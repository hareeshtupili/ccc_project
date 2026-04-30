// js/utils/optimizer.js
const Optimizer = {
  // Composite score: weights for each factor
  weights: { cost: 0.30, time: 0.25, comfort: 0.20, experience: 0.15, flexibility: 0.10 },

  scoreRoute(route) {
    const { bars } = route;
    return Math.round(
      bars.Speed       * this.weights.time +
      bars.Cost        * this.weights.cost +
      bars.Comfort     * this.weights.comfort +
      bars.Experience  * this.weights.experience +
      bars.Flexibility * this.weights.flexibility
    );
  },

  rankRoutes(routes) {
    return [...routes]
      .map(r => ({ ...r, score: this.scoreRoute(r) }))
      .sort((a, b) => b.score - a.score)
      .map((r, i) => ({ ...r, rank: i + 1, rec: i === 0 }));
  },

  estimateBudget(dest, days, travellers, style) {
    const dest_data = DESTINATIONS.find(d => d.id === dest) || { avg_budget: 20000 };
    let base = dest_data.avg_budget * (days / dest_data.avg_days);
    const mult = { budget: 0.65, mid: 1.0, comfort: 1.4, luxury: 2.2 }[style] || 1.0;
    const pax  = { solo: 1, couple: 1.6, family: 2.8, group: 4.2 }[travellers] || 1.6;
    return Math.round(base * mult * pax / 1000) * 1000;
  },

  splitBudget(total) {
    return {
      transport:     Math.round(total * 0.37),
      accommodation: Math.round(total * 0.32),
      food:          Math.round(total * 0.20),
      activities:    Math.round(total * 0.08),
      misc:          Math.round(total * 0.03),
    };
  },

  optimalDayOrder(attractions) {
    // Simple nearest-neighbour TSP approximation for demo
    if (!attractions || attractions.length < 2) return attractions;
    const visited = [attractions[0]];
    const remaining = [...attractions.slice(1)];
    while (remaining.length) {
      const last = visited[visited.length - 1];
      let minDist = Infinity, minIdx = 0;
      remaining.forEach((a, i) => {
        const d = Math.abs(a.lat - last.lat) + Math.abs(a.lon - last.lon);
        if (d < minDist) { minDist = d; minIdx = i; }
      });
      visited.push(remaining.splice(minIdx, 1)[0]);
    }
    return visited;
  },

  travelDuration(from, to, mode) {
    const dist = Math.round(
      Math.sqrt(Math.pow((from.lat - to.lat) * 111, 2) + Math.pow((from.lon - to.lon) * 111, 2))
    );
    const speeds = { flight: 800, train: 80, drive: 60, bus: 55 };
    const hrs = dist / (speeds[mode] || 60);
    return { km: dist, hrs: hrs.toFixed(1), display: hrs < 1 ? `${Math.round(hrs*60)}m` : `${Math.floor(hrs)}h ${Math.round((hrs%1)*60)}m` };
  }
};
