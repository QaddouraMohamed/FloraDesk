import { printPlants, weatherLoader } from "./ui.js";
import { getDashboardData } from "./dashboard.js";
import { getCoordinates, getWeather } from "./api.js";
import { printWeather, checkCity } from "./weather.js";

export const filterObj = { search: "", filter: "", page: 1 };

const search = document.querySelector("#search");
const filter = document.querySelector("#category");
const weatherBtn = document.querySelector("#weather-btn");

printPlants();

getDashboardData();

weatherBtn.setAttribute("disabled", "");

search.addEventListener("input", (e) => {
  filterObj.search = e.target.value;
  printPlants();
});

filter.addEventListener("change", (e) => {
  filterObj.filter = e.target.value;
  printPlants();
});

document.querySelector("#articles-container").addEventListener("click", (e) => {
  if (e.target.closest("#reset-btn")) {
    search.value = "";
    filter.value = "";
    filterObj.search = "";
    filterObj.filter = "";
    printPlants();
  }
});

city.addEventListener("input", checkCity);

weatherBtn.addEventListener("click", async () => {
  const city = document.querySelector("#city");
  const empty = document.querySelector("#empty");
  const cityNotFound = document.querySelector("#city-not-found");
  const weatherContainer = document.querySelector("#weather");

  weatherLoader();

  const coordinates = await getCoordinates(city.value);

  if (coordinates === "not found") {
    weatherContainer.classList.add("hidden");
    empty.classList.add("hidden");
    cityNotFound.classList.remove("hidden");
  } else {
    city.value = coordinates.city;
    cityNotFound.classList.add("hidden");
    empty.classList.add("hidden");
    const weather = await getWeather(coordinates);
    printWeather(weather);
  }
});
