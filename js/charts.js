function renderChart(result) {
  const canvas = document.getElementById("autoChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  // 🩵 Solo destruye el gráfico si ya existe y tiene el método destroy
  if (window.autoChart && typeof window.autoChart.destroy === "function") {
    window.autoChart.destroy();
  }

  window.autoChart = new Chart(ctx, {
    type: "radar",
    data: {
      labels: ["Funcionalidad", "Usabilidad", "Mantenibilidad", "Eficiencia", "Portabilidad"],
      datasets: [{
        label: "Evaluación de calidad",
        data: [
          result.funcionalidad,
          result.usabilidad,
          result.mantenibilidad,
          result.eficiencia,
          result.portabilidad
        ],
        borderColor: "#6366f1",
        backgroundColor: "rgba(99,102,241,0.2)",
        borderWidth: 2,
        pointBackgroundColor: "#4f46e5"
      }]
    },
    options: {
      scales: {
        r: {
          min: 0,
          max: 5,
          ticks: { stepSize: 1 },
          grid: { color: "#e5e7eb" },
          angleLines: { color: "#e5e7eb" }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}
