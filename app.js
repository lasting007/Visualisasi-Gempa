/*
 * Atlas Seismik Indonesia — visualisasi katalog USGS tahun 2025.
 * Semua angka agregat di bawah mengikuti output notebook tugas geospasial.
 */

const earthquakeData = {
  months: [
    "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
    "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
  ],
  monthlyCount: [139, 184, 179, 158, 135, 128, 178, 146, 154, 163, 145, 127],
  monthlyMagnitudeAverage: [
    4.417986, 4.505978, 4.462011, 4.482911, 4.462222, 4.443750,
    4.506180, 4.520548, 4.448052, 4.546012, 4.531724, 4.451969
  ],
  monthlyDepthAverage: [
    88.475410, 102.861082, 101.792168, 94.919968, 109.152437, 92.449742,
    99.011916, 111.403781, 94.739175, 106.846969, 82.033352, 95.958024
  ],
  provinces: [
    "Papua", "Maluku", "Nusa Tenggara Timur", "Aceh", "Sulawesi Tengah",
    "Maluku Utara", "Sumatera Utara", "Papua Tengah", "Sulawesi Utara", "Nusa Tenggara Barat"
  ],
  provinceCounts: [73, 27, 24, 23, 22, 17, 16, 15, 14, 14],
  locationInsideProvince: 336,
  locationOutsideProvince: 1500,
  total: 1836
};

const palette = {
  ink: "#263747",
  muted: "#82909a",
  grid: "rgba(38, 55, 71, 0.09)",
  orange: "#e8794f",
  orangeDark: "#c95e3a",
  blue: "#9eb5c3",
  blueDark: "#66869a",
  paper: "#fffefa"
};

const numberFormat = new Intl.NumberFormat("id-ID");
const decimalFormat = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

if (typeof Chart !== "undefined") {
  Chart.defaults.font.family = "Poppins, sans-serif";
  Chart.defaults.font.size = 10;
  Chart.defaults.color = palette.muted;
  Chart.defaults.plugins.tooltip.backgroundColor = "#172536";
  Chart.defaults.plugins.tooltip.titleColor = "#ffffff";
  Chart.defaults.plugins.tooltip.bodyColor = "#e8edf0";
  Chart.defaults.plugins.tooltip.padding = 11;
  Chart.defaults.plugins.tooltip.cornerRadius = 4;
  Chart.defaults.plugins.tooltip.displayColors = true;
  Chart.defaults.animation.duration = 700;
}

const monthlyCanvas = document.getElementById("monthlyChart");
const provinceCanvas = document.getElementById("provinceChart");
const locationCanvas = document.getElementById("locationChart");

let monthlyChart;

function createMonthlyChart() {
  const context = monthlyCanvas.getContext("2d");
  const areaGradient = context.createLinearGradient(0, 0, 0, 280);
  areaGradient.addColorStop(0, "rgba(232, 121, 79, 0.23)");
  areaGradient.addColorStop(1, "rgba(232, 121, 79, 0.005)");

  monthlyChart = new Chart(monthlyCanvas, {
    type: "line",
    data: {
      labels: earthquakeData.months,
      datasets: [{
        label: "Kejadian gempa",
        data: earthquakeData.monthlyCount,
        borderColor: palette.orange,
        backgroundColor: areaGradient,
        pointBackgroundColor: palette.paper,
        pointBorderColor: palette.orangeDark,
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2.5,
        fill: true,
        tension: 0.34
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { intersect: false, mode: "index" },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => ` ${numberFormat.format(context.parsed.y)} kejadian`
          }
        }
      },
      layout: { padding: { top: 12, right: 8, bottom: 0, left: 0 } },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { color: palette.muted, padding: 8 }
        },
        y: {
          beginAtZero: true,
          suggestedMax: 200,
          border: { display: false, dash: [3, 4] },
          grid: { color: palette.grid, drawTicks: false },
          ticks: { stepSize: 50, padding: 10, precision: 0 },
          title: {
            display: true,
            text: "JUMLAH KEJADIAN",
            color: "#98a1a7",
            font: { family: "Poppins, sans-serif", size: 8, weight: "400" },
            padding: { bottom: 8 }
          }
        }
      }
    }
  });
  monthlyCanvas.parentElement.classList.add("chart-ready");
}

function updateMonthlyChart(metric) {
  const description = document.getElementById("trend-description");
  const note = document.getElementById("trend-note");
  const axis = monthlyChart.options.scales.y;

  if (metric === "magnitude") {
    monthlyChart.data.datasets[0].data = earthquakeData.monthlyMagnitudeAverage;
    monthlyChart.data.datasets[0].label = "Magnitudo rata-rata";
    monthlyChart.data.datasets[0].borderColor = palette.blueDark;
    monthlyChart.data.datasets[0].pointBorderColor = palette.blueDark;
    monthlyChart.data.datasets[0].backgroundColor = "rgba(102, 134, 154, 0.12)";
    monthlyChart.options.scales.y.beginAtZero = false;
    monthlyChart.options.scales.y.suggestedMin = 4.3;
    monthlyChart.options.scales.y.suggestedMax = 4.7;
    monthlyChart.options.scales.y.ticks = {
      padding: 10,
      callback: (value) => decimalFormat.format(value)
    };
    monthlyChart.options.plugins.tooltip.callbacks.label = (context) => ` Magnitudo rata-rata: ${decimalFormat.format(context.parsed.y)}`;
    axis.title.text = "MAGNITUDO RATA-RATA";
    description.textContent = "Rata-rata magnitudo kejadian yang tercatat pada setiap bulan.";
    note.textContent = "Nilai rata-rata bulanan berada pada rentang sekitar 4,42 hingga 4,55.";
  } else if (metric === "depth") {
    monthlyChart.data.datasets[0].data = earthquakeData.monthlyDepthAverage;
    monthlyChart.data.datasets[0].label = "Kedalaman rata-rata";
    monthlyChart.data.datasets[0].borderColor = "#718c9d";
    monthlyChart.data.datasets[0].pointBorderColor = "#718c9d";
    monthlyChart.data.datasets[0].backgroundColor = "rgba(113, 140, 157, 0.13)";
    monthlyChart.options.scales.y.beginAtZero = true;
    monthlyChart.options.scales.y.suggestedMin = 0;
    monthlyChart.options.scales.y.suggestedMax = 130;
    monthlyChart.options.scales.y.ticks = { stepSize: 25, padding: 10 };
    monthlyChart.options.plugins.tooltip.callbacks.label = (context) => ` Kedalaman rata-rata: ${decimalFormat.format(context.parsed.y)} km`;
    axis.title.text = "KEDALAMAN RATA-RATA (KM)";
    description.textContent = "Rata-rata kedalaman hiposentrum pada setiap bulan.";
    note.textContent = "Rata-rata kedalaman bulanan tertinggi tercatat pada Agustus, sekitar 111,40 km.";
  } else {
    monthlyChart.data.datasets[0].data = earthquakeData.monthlyCount;
    monthlyChart.data.datasets[0].label = "Kejadian gempa";
    monthlyChart.data.datasets[0].borderColor = palette.orange;
    monthlyChart.data.datasets[0].pointBorderColor = palette.orangeDark;
    monthlyChart.data.datasets[0].backgroundColor = "rgba(232, 121, 79, 0.16)";
    monthlyChart.options.scales.y.beginAtZero = true;
    monthlyChart.options.scales.y.suggestedMin = 0;
    monthlyChart.options.scales.y.suggestedMax = 200;
    monthlyChart.options.scales.y.ticks = { stepSize: 50, padding: 10, precision: 0 };
    monthlyChart.options.plugins.tooltip.callbacks.label = (context) => ` ${numberFormat.format(context.parsed.y)} kejadian`;
    axis.title.text = "JUMLAH KEJADIAN";
    description.textContent = "Jumlah kejadian gempa yang tercatat pada setiap bulan.";
    note.textContent = "Februari menjadi bulan dengan jumlah kejadian tertinggi, yaitu 184 event.";
  }

  monthlyChart.update();
}

function createProvinceChart() {
  const barColors = earthquakeData.provinceCounts.map((_, index) => {
    if (index === 0) return palette.orange;
    if (index < 3) return "#d99b7f";
    return "#9eb5c3";
  });

  new Chart(provinceCanvas, {
    type: "bar",
    data: {
      labels: earthquakeData.provinces,
      datasets: [{
        label: "Jumlah episentrum",
        data: earthquakeData.provinceCounts,
        backgroundColor: barColors,
        borderRadius: 3,
        borderSkipped: false,
        barPercentage: 0.72,
        categoryPercentage: 0.82
      }]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => ` ${numberFormat.format(context.parsed.x)} kejadian`
          }
        }
      },
      layout: { padding: { top: 7, right: 12, bottom: 0, left: 0 } },
      scales: {
        x: {
          beginAtZero: true,
          suggestedMax: 80,
          border: { display: false },
          grid: { color: palette.grid, drawTicks: false },
          ticks: { stepSize: 20, padding: 8, precision: 0 },
          title: {
            display: true,
            text: "JUMLAH EPISENTRUM",
            color: "#98a1a7",
            font: { family: "Poppins, sans-serif", size: 8 },
            padding: { top: 7 }
          }
        },
        y: {
          border: { display: false },
          grid: { display: false },
          ticks: {
            color: "#65727c",
            padding: 8,
            font: { size: 9 }
          }
        }
      }
    }
  });
  provinceCanvas.parentElement.classList.add("chart-ready");
}

function createLocationChart() {
  new Chart(locationCanvas, {
    type: "pie",
    data: {
      labels: ["Dalam batas provinsi", "Di luar batas provinsi"],
      datasets: [{
        data: [earthquakeData.locationInsideProvince, earthquakeData.locationOutsideProvince],
        backgroundColor: [palette.orange, palette.blue],
        borderColor: palette.paper,
        borderWidth: 4,
        hoverOffset: 7,
        radius: "92%"
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (context) => {
              const value = context.parsed;
              const percent = (value / earthquakeData.total * 100).toLocaleString("id-ID", { maximumFractionDigits: 1 });
              return ` ${numberFormat.format(value)} kejadian (${percent}%)`;
            }
          }
        }
      }
    }
  });
  locationCanvas.parentElement.classList.add("chart-ready");
}

function showChartLoadError() {
  const areas = [monthlyCanvas, provinceCanvas, locationCanvas];
  areas.forEach((canvas) => {
    if (!canvas || typeof Chart !== "undefined") return;
    const message = document.createElement("p");
    message.className = "chart-error";
    message.textContent = "Chart.js belum berhasil dimuat. Periksa koneksi internet lalu muat ulang halaman.";
    canvas.parentElement.replaceChild(message, canvas);
  });
}

function initDashboard() {
  if (typeof Chart === "undefined") {
    showChartLoadError();
    return;
  }

  createMonthlyChart();
  createProvinceChart();
  createLocationChart();

  document.getElementById("trendMetric").addEventListener("change", (event) => {
    updateMonthlyChart(event.target.value);
  });
}

initDashboard();
