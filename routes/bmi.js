const express = require('express');
const { validateInput, calculateBMI, getCategory } = require('../utils/bmi');
const { renderPage } = require('../views/page');

const router = express.Router();

router.get('/', (req, res) => {
  res.send(renderPage());
});

router.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body;

  const error = validateInput(weight, height);
  if (error) {
    return res.status(400).send(renderPage({ values: req.body, error }));
  }

  const bmi = Number(calculateBMI(Number(weight), Number(height)).toFixed(1));
  const category = getCategory(bmi);

  res.send(renderPage({
    values: req.body,
    result: { bmi, name: category.name, cssClass: category.cssClass }
  }));
});

module.exports = router;
