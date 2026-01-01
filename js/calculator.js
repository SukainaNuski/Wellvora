function calculateBMR(weight, height, age, gender) {
    let bmr = (10 * weight) + (6.25 * height) - (5 * age);
    if (gender === 'male') {
        bmr = bmr + 5;
    } else {
        bmr = bmr - 161;
    }
    return Math.round(bmr);
}
function calculateTDEE(bmr, activityFactor) {
    return Math.round(bmr * activityFactor);
}
function calculateMacros(tdee) {
    const carbs = Math.round((tdee * 0.50) / 4);
    const protein = Math.round((tdee * 0.20) / 4);
    const fats = Math.round((tdee * 0.30) / 9);
    return { carbs: carbs, protein: protein, fats: fats };
}
function calculateBMI(weight, height) {
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    return Math.round(bmi * 10) / 10;
}
function getBMICategory(bmi) {
    if (bmi < 18.5) {
        return 'Underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
        return 'Normal weight';
    } else if (bmi >= 25 && bmi < 30) {
        return 'Overweight';
    } else {
        return 'Obese';
    }
}
function calculateIdealWeight(height) {
    const heightInMeters = height / 100;
    const minWeight = Math.round(18.5 * heightInMeters * heightInMeters);
    const maxWeight = Math.round(24.9 * heightInMeters * heightInMeters);
    return minWeight + ' - ' + maxWeight;
}
function calculateWaterIntake(weight) {
    const liters = (weight * 0.033).toFixed(1);
    return liters;
}
function validateForm(formData) {
    let isValid = true;
    const errors = [];
    if (!formData.age || formData.age < 15 || formData.age > 100) {
        errors.push('age');
        isValid = false;
    }
    if (!formData.gender) {
        errors.push('gender');
        isValid = false;
    }
    if (!formData.height || formData.height < 100 || formData.height > 250) {
        errors.push('height');
        isValid = false;
    }
    if (!formData.weight || formData.weight < 30 || formData.weight > 300) {
        errors.push('weight');
        isValid = false;
    }
    if (!formData.activity) {
        errors.push('activity');
        isValid = false;
    }
    errors.forEach(function (fieldName) {
        const field = document.getElementById(fieldName);
        if (field) {
            field.classList.add('error');
        }
    });
    return isValid;
}
function clearFormErrors() {
    const errorFields = document.querySelectorAll('.form-input.error, .form-select.error');
    errorFields.forEach(function (field) {
        field.classList.remove('error');
    });
}
function displayResults(bmr, tdee, macros, bmi, bmiCategory, idealWeight, waterIntake) {
    animateValue('bmrValue', 0, bmr, 1000, ' kcal');
    animateValue('tdeeValue', 0, tdee, 1000, ' kcal');
    document.getElementById('bmiValue').textContent = bmi;
    document.getElementById('bmiCategory').textContent = bmiCategory;
    document.getElementById('idealWeightValue').textContent = idealWeight + ' kg';
    document.getElementById('waterValue').textContent = waterIntake + ' L';
    animateValue('carbsValue', 0, macros.carbs, 1000, 'g');
    animateValue('proteinValue', 0, macros.protein, 1000, 'g');
    animateValue('fatsValue', 0, macros.fats, 1000, 'g');
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.classList.remove('hidden');
    resultsSection.classList.add('fade-in');
    setTimeout(function () {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 300);
}
function animateValue(elementId, start, end, duration, suffix) {
    const element = document.getElementById(elementId);
    if (!element) return;
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    const timer = setInterval(function () {
        current = current + increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current) + suffix;
    }, 16);
}
function handleFormSubmit(e) {
    e.preventDefault();
    clearFormErrors();
    const formData = {
        age: parseFloat(document.getElementById('age').value),
        gender: document.getElementById('gender').value,
        height: parseFloat(document.getElementById('height').value),
        weight: parseFloat(document.getElementById('weight').value),
        activity: parseFloat(document.getElementById('activity').value)
    };
    if (!validateForm(formData)) {
        showNotification('Please fill in all fields correctly', 'error');
        return;
    }
    const bmr = calculateBMR(formData.weight, formData.height, formData.age, formData.gender);
    const tdee = calculateTDEE(bmr, formData.activity);
    const macros = calculateMacros(tdee);
    const bmi = calculateBMI(formData.weight, formData.height);
    const bmiCategory = getBMICategory(bmi);
    const idealWeight = calculateIdealWeight(formData.height);
    const waterIntake = calculateWaterIntake(formData.weight);
    displayResults(bmr, tdee, macros, bmi, bmiCategory, idealWeight, waterIntake);
    saveToLocalStorage('last_calculation', {
        formData: formData,
        results: { bmr: bmr, tdee: tdee, macros: macros, bmi: bmi, bmiCategory: bmiCategory, idealWeight: idealWeight, waterIntake: waterIntake },
        date: new Date().toISOString()
    });
    showNotification('Calculation complete!', 'success');
}
function resetCalculator() {
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.classList.add('hidden');
    document.getElementById('calculatorForm').reset();
    clearFormErrors();
    document.getElementById('calculatorForm').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}
function loadPreviousCalculation() {
    const lastCalc = getFromLocalStorage('last_calculation');
    if (lastCalc && lastCalc.formData) {
        const formData = lastCalc.formData;
        const results = lastCalc.results;
        document.getElementById('age').value = formData.age;
        document.getElementById('gender').value = formData.gender;
        document.getElementById('height').value = formData.height;
        document.getElementById('weight').value = formData.weight;
        document.getElementById('activity').value = formData.activity;
        if (results) {
            displayResults(results.bmr, results.tdee, results.macros, results.bmi, results.bmiCategory, results.idealWeight, results.waterIntake);
        }
    }
}
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('calculatorForm');
    form.addEventListener('submit', handleFormSubmit);
    const recalculateBtn = document.getElementById('recalculateBtn');
    recalculateBtn.addEventListener('click', resetCalculator);
    const inputs = document.querySelectorAll('.form-input, .form-select');
    inputs.forEach(function (input) {
        input.addEventListener('input', function () {
            input.classList.remove('error');
        });
    });
});

