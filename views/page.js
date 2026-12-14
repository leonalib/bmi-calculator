function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPage({ values = {}, result = null, error = null } = {}) {
  const weight = values.weight !== undefined ? escapeHtml(values.weight) : '';
  const height = values.height !== undefined ? escapeHtml(values.height) : '';

  const errorBlock = error
    ? `<div class="message error" role="alert">${escapeHtml(error)}</div>`
    : '';

  const resultBlock = result
    ? `<div class="message result ${result.cssClass}">
         <p class="bmi-value">Your BMI: <strong>${result.bmi.toFixed(1)}</strong></p>
         <p class="bmi-category">Category: <strong>${result.name}</strong></p>
       </div>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="card">
    <h1>BMI Calculator</h1>
    <p class="subtitle">Enter your weight and height to find your Body Mass Index.</p>

    <form action="/calculate-bmi" method="POST" id="bmi-form" novalidate>
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" step="any" min="0"
             placeholder="e.g. 65" value="${weight}" required autofocus>

      <label for="height">Height (cm)</label>
      <input type="number" id="height" name="height" step="any" min="0"
             placeholder="e.g. 170" value="${height}" required>

      <button type="submit">Calculate BMI</button>
    </form>

    ${errorBlock}
    ${resultBlock}
  </main>

  <script>
    document.getElementById('bmi-form').addEventListener('submit', function (e) {
      const w = Number(document.getElementById('weight').value);
      const h = Number(document.getElementById('height').value);
      if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
        e.preventDefault();
        alert('Please enter positive numbers for weight and height.');
      }
    });
  </script>
</body>
</html>`;
}

module.exports = { renderPage };
