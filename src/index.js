import "./css/index.scss";
import carData from "./car-dataset.json";

document.addEventListener("DOMContentLoaded", () => {
  const yearSelect = document.getElementById("yearSelect");
  const makeSelect = document.getElementById("makeSelect");
  const modelSelect = document.getElementById("modelSelect");

  // ===== Populates Year dropdown =====
  const years = [...new Set(carData.map(car => car.year))];
  yearSelect.appendChild(new Option("Select Year", ""));
  years.forEach(year => {
    yearSelect.appendChild(new Option(year, year));
  });

  // ===== Updates Make dropdown when Year changes =====
  yearSelect.addEventListener("change", () => {
    const selectedYear = yearSelect.value;

    // ==== Filters "Manufacturer" (make) for that year ====
    const makes = [...new Set(
      carData
        .filter(car => car.year == selectedYear)
        .map(car => car.Manufacturer) // Make sure this matches your JSON key
    )];
    // ==== Finds price for the selected options ====


    // ==== Resets Make dropdown ====
    makeSelect.innerHTML = "";
    makeSelect.appendChild(new Option("Select Make", ""));

    makes.forEach(make => {
      makeSelect.appendChild(new Option(make, make));
    });

    // ==== Resets Model dropdown ====
    modelSelect.innerHTML = "";
    modelSelect.appendChild(new Option("Select Model", ""));
  });

  // ===== Updates Model dropdown when Make changes =====
  makeSelect.addEventListener("change", () => {
    const selectedYear = yearSelect.value;
    const selectedMake = makeSelect.value;

    const models = [...new Set(
      carData
        .filter(car => car.year == selectedYear && car.Manufacturer == selectedMake)
        .map(car => car.model) 
    )];
  // ==== Blank options until clicked ====
    modelSelect.innerHTML = "";
    modelSelect.appendChild(new Option("Select Model", ""));

    models.forEach(model => {
      modelSelect.appendChild(new Option(model, model));
    });
  });
  // ==== Search Event ====
    // ===== Search button click =====
    const searchBtn = document.getElementById("searchBtn"); // <-- Make sure button has this ID
    searchBtn.addEventListener("click", () => {
      const selectedYear = yearSelect.value;
      const selectedMake = makeSelect.value;
      const selectedModel = modelSelect.value;
  
      // Find the matching car
      const car = carData.find(
        c =>
          c.year == selectedYear &&
          c.Manufacturer == selectedMake &&
          c.model == selectedModel
      );
  
      if (car) {
        console.log(`Car: ${car.year} ${car.Manufacturer} ${car.model}`);
        console.log(`Price: $${car.price}`);
      } else {
        console.log("No matching car found.");
      }
    });
  

});
