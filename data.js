// ─── CONSTANTS ──────────────────────────────────────────────────────
const TYPES = ['myoelectric', 'body-powered', 'hybrid'];

const TYPE_COLORS = {
  'myoelectric':  { border: '#00e5c0', bg: 'rgba(0,229,192,0.7)' },
  'body-powered': { border: '#4d6bfe', bg: 'rgba(77,107,254,0.7)' },
  'hybrid':       { border: '#ffc94d', bg: 'rgba(255,201,77,0.7)' }
};

// ─── UTILITY FUNCTIONS ───────────────────────────────────────────────
function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function randInt(min, max) {
  return Math.floor(rand(min, max + 1));
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

// ─── GENERATE 120 SIMULATED PATIENTS ────────────────────────────────
const patients = Array.from({ length: 120 }, (_, i) => {
  const type = TYPES[i % 3];

  // Base accuracy varies by device type
  const baseAcc =
    type === 'myoelectric'  ? 88 :
    type === 'body-powered' ? 76 : 83;

  const accuracy = clamp(rand(baseAcc - 10, baseAcc + 10), 55, 99);

  // Comfort is loosely correlated with accuracy (Pearson r ≈ 0.6)
  const comfort = clamp(rand(accuracy / 14, accuracy / 11), 1, 10);

  return {
    id:       `P${String(i + 1).padStart(3, '0')}`,
    type,
    accuracy: +accuracy.toFixed(1),
    comfort:  +comfort.toFixed(1),
    usage:    +rand(4, 14).toFixed(1),    // daily wear hours
    snr:      +rand(12, 38).toFixed(1)    // EMG signal-to-noise ratio (dB)
  };
});
