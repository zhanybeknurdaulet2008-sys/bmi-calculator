// HTML rendering helpers

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderPage({ error = null, result = null, values = {} } = {}) {
  const weight = values.weight !== undefined ? escapeHtml(values.weight) : '';
  const height = values.height !== undefined ? escapeHtml(values.height) : '';

  const errorBlock = error
    ? `<div class="message error" role="alert">${escapeHtml(error)}</div>`
    : '';

  const resultBlock = result
    ? `<div class="message result ${result.className}" role="status">
         <p class="bmi-value">Your BMI: <strong>${result.bmi.toFixed(1)}</strong></p>
         <p class="bmi-category">Category: <strong>${escapeHtml(result.label)}</strong></p>
       </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="card">
    <h1>BMI Calculator</h1>
    <p class="subtitle">Enter your weight and height to find your Body Mass Index.</p>

    ${errorBlock}

    <form action="/calculate-bmi" method="POST" novalidate>
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" step="any" min="0"
             placeholder="e.g. 70" value="${weight}" required>

      <label for="height">Height (m)</label>
      <input type="number" id="height" name="height" step="any" min="0"
             placeholder="e.g. 1.75" value="${height}" required>

      <button type="submit">Calculate BMI</button>
    </form>

    ${resultBlock}

    <ul class="legend">
      <li><span class="dot underweight"></span>Underweight &lt; 18.5</li>
      <li><span class="dot normal"></span>Normal 18.5 – 24.9</li>
      <li><span class="dot overweight"></span>Overweight 25 – 29.9</li>
      <li><span class="dot obese"></span>Obese &ge; 30</li>
    </ul>
  </main>
</body>
</html>`;
}

module.exports = { renderPage };
