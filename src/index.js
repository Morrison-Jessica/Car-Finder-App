// Imports your SCSS stylesheet
import './css/index.scss';
// Imports json data
import carData from './car-dataset.json';

document.addEventListener('click', () => {
    const yearSelect = document.getElementById("yearSelect");
// ============= YEAR ================
// Add placeholder option
const placeholderOption = document.createElement("option");
placeholderOption.textContent = "Select Year";
placeholderOption.disabled = true;
placeholderOption.selected = true;
yearSelect.appendChild(placeholderOption);

// Now add actual years
const years = [...new Set(carData.map(car => car.year))];
years.forEach(year => {
  const option = document.createElement("option");
  option.value = year;
  option.textContent = year;
  yearSelect.appendChild(option);
});
//========== MAKE ===============
const yearSelect = document.getElementById("yearSelect");

// Add placeholder option
const placeholderOption = document.createElement("option");
placeholderOption.textContent = "Select Year";
placeholderOption.disabled = true;
placeholderOption.selected = true;
yearSelect.appendChild(placeholderOption);

// Now add actual years
const years = [...new Set(carData.map(car => car.year))];
years.forEach(year => {
  const option = document.createElement("option");
  option.value = year;
  option.textContent = year;
  yearSelect.appendChild(option);
});
// =========== MODEL ==============
const yearSelect = document.getElementById("yearSelect");

// Add placeholder option
const placeholderOption = document.createElement("option");
placeholderOption.textContent = "Select Year";
placeholderOption.disabled = true;
placeholderOption.selected = true;
yearSelect.appendChild(placeholderOption);

// Now add actual years
const years = [...new Set(carData.map(car => car.year))];
years.forEach(year => {
  const option = document.createElement("option");
  option.value = year;
  option.textContent = year;
  yearSelect.appendChild(option);
    });
});
  



// ======== SHOW RESULTS IN CONSOLE ==============
// CHECK TO SEE IF CODE IS CORRECT
const makeSelect = document.getElementById("makeSelect");
// Loop through data to get unique make
const make = [...new Set(carData.map(car => car.make))];
years.forEach(make => {
  const option = document.createElement("option");
  option.value = make;
  option.textContent = make;
  yearSelect.appendChild(option); 


//
//
// ======================================
const resultDiv = document.getElementById('result');
const searchBtn = document.querySelector('button');

searchBtn.addEventListener('click', () => {
  const year = document.getElementById('yearSelect').value;
  const make = document.getElementById('makeSelect').value;
  const model = document.getElementById('modelSelect').value;


// ============== RESULTS CODE? ==============  
  // Find match in carData
  const match = carData.find(car =>
    car.year == year &&
    car.make === make &&
    car.model === model
  );

  if (match) {
    resultDiv.textContent = `Price: $${match.price}`;
  } else {
    resultDiv.textContent = 'No matching car found.';
  }
});

});
