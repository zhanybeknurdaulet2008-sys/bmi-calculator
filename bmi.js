function validateInput(weightRaw, heightRaw) {
  if (weightRaw === undefined || heightRaw === undefined ||
      String(weightRaw).trim() === '' || String(heightRaw).trim() === '') {
    return 'Both weight and height are required.';
  }
  const weight = Number(weightRaw);
  const height = Number(heightRaw);
  if (!Number.isFinite(weight) || !Number.isFinite(height)) {
    return 'Weight and height must be valid numbers.';
  }
  if (weight <= 0 || height <= 0) {
    return 'Weight and height must be greater than 0.';
  }
  return null;
}


function calculateBMI(weight, height) {
  return weight / (height * height);
}

function getCategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', className: 'underweight' };
  if (bmi < 25) return { label: 'Normal weight', className: 'normal' };
  if (bmi < 30) return { label: 'Overweight', className: 'overweight' };
  return { label: 'Obese', className: 'obese' };
}

module.exports = { validateInput, calculateBMI, getCategory };
