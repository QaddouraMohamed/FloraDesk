import { printPlants, weatherLoader, showModale, hideModale } from "./ui.js";
import { getDashboardData } from "./dashboard.js";
import { getCoordinates, getWeather } from "./api.js";
import { printWeather, checkCity } from "./weather.js";
import { checkRegex, addPlant } from "./crud.js";

export const filterObj = { search: "", filter: "", page: 1 };

const search = document.querySelector("#search");
const filter = document.querySelector("#category");
const weatherBtn = document.querySelector("#weather-btn");

//----------crud consts
const openAddBtn = document.querySelector("#add-btn");
const closeAddBtns = document.querySelectorAll(".close-add");
const addSection = document.querySelector("#add-section");
const addForm = document.querySelector("#add-form");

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

openAddBtn.addEventListener("click", () => showModale(addSection));

closeAddBtns.forEach((btn) => {
  btn.addEventListener("click", () => hideModale(addSection));
});

addForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.querySelector("#name-add");
  const invalidName = document.querySelector("#invalid-name-add");
  const scienName = document.querySelector("#scientific-name-add");
  const invalidScienName = document.querySelector(
    "#invalid-scientific-name-add",
  );
  const urlImage = document.querySelector("#url-img-add");
  const invalidUrlImage = document.querySelector("#invalid-url-add");

  checkRegex(
    name,
    invalidName,
    scienName,
    invalidScienName,
    urlImage,
    invalidUrlImage,
  );

  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData.entries());

  addPlant(data);

  printPlants();

  getDashboardData();

  hideModale(addSection);
});
