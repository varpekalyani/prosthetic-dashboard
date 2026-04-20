// ─── STATE ────────────────────────────────────────────────────────────
let activeFilter = 'all';

// ─── FILTER HANDLER ───────────────────────────────────────────────────
function filterData(f, btn) {
  activeFilter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  updateAll();
}

// ─── GET FILTERED DATASET ─────────────────────────────────────────────
function getFiltered() {
  return activeFilter === 'all'
    ? patients
    : patients.filter(p => p.type === activeFilter);
}

// ─── UPDATE ALL CHARTS + KPIs + TABLE ────────────────────────────────
function updateAll() {
  const data = getFiltered();
  updateKPIs(data);
  updateScatter(data);
  updateDonut(data);
  updateLine(data);
  updateHist(data);
  updateBar(data);
  updateUsage(data);
  renderTable(data.slice(0, 8));
}

// ─── KPI CALCULATIONS ────────────────────────────────────────────────
function updateKPIs(data) {
  const avgAcc  = data.reduce((s, p) => s + p.accuracy, 0) / data.length;
  const avgComf = data.reduce((s, p) => s + p.comfort,  0) / data.length;

  // Pearson correlation coefficient
  const mx = avgAcc, my = avgComf;
  let num = 0, dx2 = 0, dy2 = 0;
  data.forEach(p => {
    num += (p.accuracy - mx) * (p.comfort - my);
    dx2 += (p.accuracy - mx) ** 2;
    dy2 += (p.comfort  - my) ** 2;
  });
  const r = num / Math.sqrt(dx2 * dy2) || 0;

  // Conflict zone: high accuracy but low comfort
  const conflict = data.filter(p => p.accuracy > 85 && p.comfort < 5).length / data.length;

  document.getElementById('kpi-acc').textContent     = avgAcc.toFixed(1) + '%';
  document.getElementById('kpi-comfort').innerHTML   = avgComf.toFixed(1) + '<span style="font-size:16px">/10</span>';
  document.getElementById('kpi-corr').textContent    = r.toFixed(2);
  document.getElementById('kpi-conflict').textContent= (conflict * 100).toFixed(0) + '%';
}

// ─── TABLE RENDER ─────────────────────────────────────────────────────
function renderTable(data) {
  const tbody = document.getElementById('tableBody');

  const comfortPill = c =>
    c >= 8 ? 'pill-green' :
    c >= 5 ? 'pill-yellow' :
             'pill-red';

  const statusLabel = p =>
    (p.accuracy > 85 && p.comfort >= 6) ? 'Optimal' :
    (p.comfort < 5)                      ? 'Review'  :
                                           'Fair';

  const statusPill = p =>
    (p.accuracy > 85 && p.comfort >= 6) ? 'pill-green' :
    (p.comfort < 5)                      ? 'pill-red'   :
                                           'pill-yellow';

  const deviceStyle = t =>
    t === 'body-powered'
      ? 'background:rgba(77,107,254,0.12);color:#4d6bfe'
      : '';

  tbody.innerHTML = data.map(p => `
    <tr>
      <td style="font-family:'Space Mono',monospace;font-size:11px;color:var(--muted)">${p.id}</td>

      <td>
        <span class="pill ${p.type === 'myoelectric' ? 'pill-green' : p.type === 'body-powered' ? '' : 'pill-yellow'}"
              style="${deviceStyle(p.type)}">
          ${p.type}
        </span>
      </td>

      <td>
        <div class="score-bar">
          <div class="bar-track">
            <div class="bar-fill" style="
              width:${p.accuracy}%;
              background:${p.accuracy > 85 ? '#00e5c0' : p.accuracy > 70 ? '#ffc94d' : '#ff6b6b'}
            "></div>
          </div>
          <span style="font-size:11px;font-family:'Space Mono',monospace;min-width:38px">${p.accuracy}%</span>
        </div>
      </td>

      <td>
        <div class="score-bar">
          <div class="bar-track">
            <div class="bar-fill" style="
              width:${p.comfort * 10}%;
              background:${p.comfort >= 7 ? '#00e5c0' : p.comfort >= 4 ? '#ffc94d' : '#ff6b6b'}
            "></div>
          </div>
          <span class="pill ${comfortPill(p.comfort)}" style="min-width:28px;text-align:center">${p.comfort}</span>
        </div>
      </td>

      <td style="font-size:12px">${p.usage}h</td>

      <td>
        <span class="pill ${statusPill(p)}">${statusLabel(p)}</span>
      </td>
    </tr>
  `).join('');
}

// ─── INIT ─────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateAll();
  initRadar(); // radar uses static data, only needs to be created once
});
