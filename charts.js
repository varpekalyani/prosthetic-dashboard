// ─── CHART REGISTRY ──────────────────────────────────────────────────
// Holds Chart.js instances so we can update instead of recreate
const charts = {};

// ─── GLOBAL CHART DEFAULTS ───────────────────────────────────────────
Chart.defaults.color        = '#6b7fa3';
Chart.defaults.borderColor  = 'rgba(255,255,255,0.04)';
Chart.defaults.font.family  = "'DM Sans', sans-serif";

// ─── SCATTER: ACCURACY vs COMFORT ────────────────────────────────────
function updateScatter(data) {
  const datasets = TYPES.map(t => ({
    label:           t,
    data:            data.filter(p => p.type === t).map(p => ({ x: p.accuracy, y: p.comfort, id: p.id })),
    backgroundColor: TYPE_COLORS[t].bg,
    borderColor:     TYPE_COLORS[t].border,
    borderWidth:     1,
    pointRadius:     5,
    pointHoverRadius:7
  }));

  if (charts.scatter) {
    charts.scatter.data.datasets = datasets;
    charts.scatter.update();
    return;
  }

  charts.scatter = new Chart(document.getElementById('scatterChart'), {
    type: 'scatter',
    data: { datasets },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => `${ctx.raw.id}: Acc ${ctx.raw.x}% | Comfort ${ctx.raw.y}`
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Accuracy (%)', color: '#6b7fa3', font: { size: 11 } },
          grid:  { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#6b7fa3' },
          min: 50, max: 100
        },
        y: {
          title: { display: true, text: 'Comfort Score', color: '#6b7fa3', font: { size: 11 } },
          grid:  { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#6b7fa3' },
          min: 0, max: 10
        }
      }
    }
  });
}

// ─── DONUT: DEVICE TYPE DISTRIBUTION ─────────────────────────────────
function updateDonut(data) {
  const counts = TYPES.map(t => data.filter(p => p.type === t).length);

  if (charts.donut) {
    charts.donut.data.datasets[0].data = counts;
    charts.donut.update();
    return;
  }

  charts.donut = new Chart(document.getElementById('donutChart'), {
    type: 'doughnut',
    data: {
      labels: ['Myoelectric', 'Body-Powered', 'Hybrid'],
      datasets: [{
        data: counts,
        backgroundColor: ['rgba(0,229,192,0.8)', 'rgba(77,107,254,0.8)', 'rgba(255,201,77,0.8)'],
        borderColor: ['#0b0f1a'],
        borderWidth: 3
      }]
    },
    options: {
      cutout: '68%',
      responsive: true,
      plugins: {
        legend: { position: 'bottom', labels: { color: '#6b7fa3', padding: 14, font: { size: 11 } } },
        tooltip: { callbacks: { label: ctx => `${ctx.label}: ${ctx.raw} patients` } }
      }
    }
  });
}

// ─── LINE: ACCURACY OVER SESSIONS ────────────────────────────────────
function updateLine(data) {
  const sessions = Array.from({ length: 8 }, (_, i) => i + 1);
  const myo    = sessions.map(s => clamp(rand(84, 94) + s * 0.4, 70, 99));
  const body   = sessions.map(s => clamp(rand(72, 82) + s * 0.6, 60, 95));
  const hybrid = sessions.map(s => clamp(rand(79, 88) + s * 0.5, 65, 98));

  if (charts.line) {
    charts.line.data.datasets[0].data = myo;
    charts.line.data.datasets[1].data = body;
    charts.line.data.datasets[2].data = hybrid;
    charts.line.update();
    return;
  }

  charts.line = new Chart(document.getElementById('lineChart'), {
    type: 'line',
    data: {
      labels: sessions.map(s => `S${s}`),
      datasets: [
        { label: 'Myoelectric',  data: myo,    borderColor: '#00e5c0', backgroundColor: 'rgba(0,229,192,0.08)',  tension: 0.4, fill: true, pointRadius: 4 },
        { label: 'Body-Powered', data: body,   borderColor: '#4d6bfe', backgroundColor: 'rgba(77,107,254,0.08)', tension: 0.4, fill: true, pointRadius: 4 },
        { label: 'Hybrid',       data: hybrid, borderColor: '#ffc94d', backgroundColor: 'rgba(255,201,77,0.08)', tension: 0.4, fill: true, pointRadius: 4 }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: '#6b7fa3', font: { size: 11 } } } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#6b7fa3' } },
        y: {
          grid:  { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#6b7fa3' },
          min: 60, max: 100,
          title: { display: true, text: 'Accuracy (%)', color: '#6b7fa3', font: { size: 11 } }
        }
      }
    }
  });
}

// ─── HISTOGRAM: COMFORT DISTRIBUTION ─────────────────────────────────
function updateHist(data) {
  const counts = Array(10).fill(0);
  data.forEach(p => {
    const b = Math.min(Math.floor(p.comfort), 9);
    counts[b]++;
  });
  const labels = Array.from({ length: 10 }, (_, i) => `${i}–${i + 1}`);

  if (charts.hist) {
    charts.hist.data.datasets[0].data = counts;
    charts.hist.update();
    return;
  }

  charts.hist = new Chart(document.getElementById('histChart'), {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Patients',
        data: counts,
        backgroundColor: counts.map((_, i) =>
          i < 4 ? 'rgba(255,107,107,0.7)' :
          i < 7 ? 'rgba(255,201,77,0.7)'  :
                  'rgba(0,229,192,0.7)'
        ),
        borderRadius: 4,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#6b7fa3', font: { size: 10 } } },
        y: {
          grid:  { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#6b7fa3' },
          title: { display: true, text: 'Count', color: '#6b7fa3', font: { size: 10 } }
        }
      }
    }
  });
}

// ─── BAR: ACCURACY BY DEVICE ──────────────────────────────────────────
function updateBar(data) {
  const avgs = TYPES.map(t => {
    const d = data.filter(p => p.type === t);
    if (!d.length) return 0;
    return +(d.reduce((s, p) => s + p.accuracy, 0) / d.length).toFixed(1);
  });

  if (charts.bar) {
    charts.bar.data.datasets[0].data = avgs;
    charts.bar.update();
    return;
  }

  charts.bar = new Chart(document.getElementById('barChart'), {
    type: 'bar',
    data: {
      labels: ['Myoelectric', 'Body-Powered', 'Hybrid'],
      datasets: [{
        label: 'Avg Accuracy (%)',
        data: avgs,
        backgroundColor: ['rgba(0,229,192,0.8)', 'rgba(77,107,254,0.8)', 'rgba(255,201,77,0.8)'],
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => `${ctx.raw}% avg accuracy` } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#6b7fa3', font: { size: 10 } } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#6b7fa3' }, min: 60, max: 100 }
      }
    }
  });
}

// ─── RADAR: EMG SIGNAL QUALITY (SNR) ─────────────────────────────────
function initRadar() {
  if (charts.radar) return;

  charts.radar = new Chart(document.getElementById('radarChart'), {
    type: 'radar',
    data: {
      labels: ['Grip', 'Elbow', 'Wrist', 'Finger', 'Thumb', 'Forearm'],
      datasets: [
        {
          label: 'Myoelectric',
          data: [34, 28, 31, 27, 29, 33],
          backgroundColor: 'rgba(0,229,192,0.15)',
          borderColor: '#00e5c0',
          pointBackgroundColor: '#00e5c0',
          borderWidth: 2
        },
        {
          label: 'Body-Powered',
          data: [22, 30, 19, 15, 17, 25],
          backgroundColor: 'rgba(77,107,254,0.15)',
          borderColor: '#4d6bfe',
          pointBackgroundColor: '#4d6bfe',
          borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: '#6b7fa3', font: { size: 10 } } } },
      scales: {
        r: {
          grid:         { color: 'rgba(255,255,255,0.06)' },
          pointLabels:  { color: '#6b7fa3', font: { size: 10 } },
          ticks:        { color: '#6b7fa3', backdropColor: 'transparent', font: { size: 9 } },
          min: 0, max: 40
        }
      }
    }
  });
}

// ─── BAR (HORIZONTAL): DAILY USAGE HOURS ─────────────────────────────
function updateUsage(data) {
  const buckets    = ['0–4h', '4–6h', '6–8h', '8–10h', '10–12h', '12h+'];
  const thresholds = [4, 6, 8, 10, 12, Infinity];
  const counts     = Array(6).fill(0);

  data.forEach(p => {
    for (let i = 0; i < thresholds.length; i++) {
      if (p.usage < thresholds[i]) { counts[i]++; break; }
    }
  });

  if (charts.usage) {
    charts.usage.data.datasets[0].data = counts;
    charts.usage.update();
    return;
  }

  charts.usage = new Chart(document.getElementById('usageChart'), {
    type: 'bar',
    data: {
      labels: buckets,
      datasets: [{
        label: 'Patients',
        data: counts,
        backgroundColor: 'rgba(77,107,254,0.75)',
        borderRadius: 4,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#6b7fa3', font: { size: 10 } } },
        y: { grid: { display: false },                   ticks: { color: '#6b7fa3', font: { size: 10 } } }
      }
    }
  });
}
