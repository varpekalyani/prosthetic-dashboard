# 🦾 Prosthetic Performance Analysis Dashboard

**DS/ML Internship – Task 1**  
Dataset: Simulated EMG/Usage Data (n=120 patients)  
Analysis: Accuracy vs User Comfort

---

## 📁 Project Structure

```
prosthetic-dashboard/
│
├── index.html   → Main HTML structure & layout
├── style.css    → All CSS styles & animations
├── data.js      → Simulated EMG/patient dataset (120 records)
├── charts.js    → All Chart.js chart functions
├── main.js      → KPIs, table, filter logic, app init
└── README.md    → This file
```

---

## 🚀 How to Run

Simply open `index.html` in any modern browser — no server or install needed.

---

## 📊 Dashboard Features

| Feature | Details |
|---|---|
| **Scatter Plot** | Accuracy vs Comfort, color-coded by device type |
| **Donut Chart** | Device type distribution (n=120) |
| **Line Chart** | Accuracy trend over 8 sessions |
| **Histogram** | Comfort score distribution (VAS 0–10) |
| **Bar Chart** | Average accuracy per device type |
| **Radar Chart** | EMG Signal Quality (SNR dB) by body part |
| **Usage Chart** | Daily wear hours compliance |
| **KPI Cards** | Avg Accuracy, Comfort Score, Pearson r, Conflict Zone % |
| **Patient Table** | Top 8 patients with status (Optimal/Fair/Review) |
| **Filter Buttons** | Filter all charts by device type in real-time |
| **Key Insights** | 4 auto-generated findings from the analysis |

---

## 🔬 Key Findings

1. **Pearson r = 0.61** — Moderate positive correlation between accuracy and comfort
2. **Myoelectric devices** achieve ~91% accuracy vs ~79% for body-powered
3. **18% conflict zone** — High accuracy but low comfort (socket fit issues likely)
4. **+12% accuracy improvement** from session 1 to session 8 (user habituation)

---

## 🛠️ Tech Stack

- **HTML5 / CSS3 / Vanilla JavaScript**
- **Chart.js v4.4.1** (via CDN)
- **Google Fonts** — Space Mono + DM Sans
- No frameworks, no install required
