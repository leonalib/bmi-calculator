function validateInput(weight, height) {
  if (weight === undefined || height === undefined ||
      String(weight).trim() === '' || String(height).trim() === '') {
    return 'Please enter both weight and height.';
  }
  const w = Number(weight);
  const h = Number(height);
  if (!Number.isFinite(w) || !Number.isFinite(h)) {
    return 'Weight and height must be valid numbers.';
  }
  if (w <= 0 || h <= 0) {
    return 'Weight and height must be greater than 0.';
  }
  return null;
}

function calculateBMI(weight, heightCm) {
  const heightM = heightCm / 100;
  return weight / (heightM * heightM);
}

function getCategory(bmi) {
  if (bmi < 18.5) return { name: 'Underweight', cssClass: 'underweight' };
  if (bmi < 25)   return { name: 'Normal weight', cssClass: 'normal' };
  if (bmi < 30)   return { name: 'Overweight', cssClass: 'overweight' };
  return { name: 'Obese', cssClass: 'obese' };
}

module.exports = { validateInput, calculateBMI, getCategory };
