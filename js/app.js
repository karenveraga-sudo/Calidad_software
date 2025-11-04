document.addEventListener("DOMContentLoaded", () => {
  // Scroll suave
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // --- Evaluación automática
  const inputType = document.getElementById("inputType");
  const codeInput = document.getElementById("codeInput");
  const fileInput = document.getElementById("fileInput");
  const githubUrl = document.getElementById("githubUrl");
  const analyzeBtn = document.getElementById("analyzeBtn");
  const resultsDiv = document.getElementById("autoResults");
  const summary = document.getElementById("autoSummary");

  inputType.addEventListener("change", () => {
    [codeInput, fileInput, githubUrl].forEach(el => el.classList.add("hidden"));
    if (inputType.value === "code") codeInput.classList.remove("hidden");
    if (inputType.value === "file") fileInput.classList.remove("hidden");
    if (inputType.value === "github") githubUrl.classList.remove("hidden");
  });

  analyzeBtn.addEventListener("click", async () => {
    let content = "";
    let type = inputType.value;

    if (type === "code") content = codeInput.value.trim();
    if (type === "github") content = githubUrl.value.trim();
    if (type === "file") {
      const file = fileInput.files[0];
      if (!file) return alert("Selecciona un archivo primero");
      content = await file.text();
      type = "code";
    }

    if (!content) {
      alert("Por favor ingresa o selecciona algo para analizar.");
      return;
    }

    const result = await evaluateCode(content, type);
    resultsDiv.classList.remove("hidden");
    renderChart(result);
    summary.textContent = result.resumenIA;
  });
});
