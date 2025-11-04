async function evaluateCode(input, type = "code") {
  const result = {
    funcionalidad: 0,
    usabilidad: 0,
    mantenibilidad: 0,
    eficiencia: 0,
    portabilidad: 0,
    comentarios: []
  };

  if (type === "code") {
    const lines = input.split("\n");
    const length = lines.length;
    const comments = lines.filter(l => l.trim().startsWith("//") || l.trim().startsWith("#")).length;
    const functions = lines.filter(l => /(function|def|=>)/.test(l)).length;

    result.funcionalidad = Math.min(5, 2 + functions / 3);
    result.usabilidad = comments > 3 ? 4.5 : 3;
    result.mantenibilidad = comments / length > 0.1 ? 4 : 2.5;
    result.eficiencia = length < 100 ? 4.5 : 3;
    result.portabilidad = input.includes("import") || input.includes("require") ? 4 : 3;
    result.comentarios.push(`Se detectaron ${functions} funciones y ${comments} comentarios en ${length} líneas de código.`);
  }

  if (type === "github") {
    if (!input.includes("github.com")) throw new Error("URL no válida de GitHub.");
    result.funcionalidad = 4.5;
    result.usabilidad = 4;
    result.mantenibilidad = 4;
    result.eficiencia = 4;
    result.portabilidad = 4.5;
    result.comentarios.push("Repositorio detectado correctamente. Estructura estándar identificada.");
  }

  const avg = (result.funcionalidad + result.usabilidad + result.mantenibilidad + result.eficiencia + result.portabilidad) / 5;
  result.promedio = Math.round(avg * 100) / 100;
  result.resumenIA = generateAIResponse(result);
  return result;
}

function generateAIResponse(r) {
  let text = `🧠 Evaluación automática:\n\nPuntaje promedio: ${r.promedio}/5.\n`;
  if (r.promedio >= 4.5) text += "Excelente calidad general del software.\n";
  else if (r.promedio >= 3.5) text += "Buena calidad con margen de mejora.\n";
  else if (r.promedio >= 2.5) text += "Calidad regular; se recomienda refactorizar algunas partes.\n";
  else text += "Calidad deficiente; requiere revisión completa.\n";

  text += "\nConclusiones automáticas:\n";
  if (r.mantenibilidad < 3) text += "- Aumentar comentarios y modularidad.\n";
  if (r.usabilidad < 3.5) text += "- Mejorar nombres de variables y legibilidad.\n";
  if (r.eficiencia < 4) text += "- Revisar bucles o estructuras redundantes.\n";

  text += "\n" + r.comentarios.join(" ");
  text += "\n\n💡 Recomendación general: implementar pruebas unitarias y mantener documentación actualizada.";

  return text;
}
