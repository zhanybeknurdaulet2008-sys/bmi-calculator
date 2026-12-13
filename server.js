const express = require('express');
const path = require('path');
const { validateInput, calculateBMI, getCategory } = require('./bmi');
const { renderPage } = require('./views');

const app = express();
const PORT = 3000;

// Middleware: parse URL-encoded form bodies into req.body
app.use(express.urlencoded({ extended: true }));
// Serve static files (CSS) from /public
app.use(express.static(path.join(__dirname, 'public')));

// GET / -> show the form
app.get('/', (req, res) => {
  res.send(renderPage());
});

// POST /calculate-bmi -> validate, calculate, show result
app.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body;

  const error = validateInput(weight, height);
  if (error) {
    return res.status(400).send(renderPage({ error, values: { weight, height } }));
  }

  const bmi = calculateBMI(Number(weight), Number(height));
  const category = getCategory(bmi);

  res.send(renderPage({
    result: { bmi, label: category.label, className: category.className },
    values: { weight, height }
  }));
});

app.listen(PORT, () => {
  console.log(`BMI calculator running at http://localhost:${PORT}`);
});
