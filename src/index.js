// Imports your SCSS stylesheet
import './styles.scss';
import carData from './data';

const yearSelect = document.getElementById("yearSelect");
// Loop through data to get unique years:
const years = [...new Set(carData.map(car => car.year))];
years.forEach(year => {
  const option = document.createElement("option");
  option.value = year;
  option.textContent = year;
  yearSelect.appendChild(option);
});
