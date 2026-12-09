import {
  printPlants,
  sortPlants,
  weatherLoader,
  showModale,
  hideModale,
} from "./ui.js";
import { getDashboardData } from "./dashboard.js";
import { getCoordinates, getWeather } from "./api.js";
import { printWeather, checkCity } from "./weather.js";
import {
  checkRegex,
  addPlant,
  deletePlant,
  fillmodale,
  modifyPlant,
} from "./crud.js";

export const filterObj = { search: "", filter: "", sort: "", page: 1 };

let id = null;

const search = document.querySelector("#search");
const filter = document.querySelector("#category");
const sortOption = document.querySelector("#sort");
const weatherBtn = document.querySelector("#weather-btn");

//----------crud consts
const openAddBtn = document.querySelector("#add-btn");
const closeAddBtns = document.querySelectorAll(".close-add");
const addSection = document.querySelector("#add-section");
const addForm = document.querySelector("#add-form");

const deleteSection = document.querySelector("#delete-section");
const closeDeleteBtns = document.querySelectorAll(".close-delete");
const deleteForm = document.querySelector("#delete-form");

const modifySection = document.querySelector("#modify-section");
const closeModifyBtns = document.querySelectorAll(".close-modify");
const modifyForm = document.querySelector("#modify-form");

printPlants();

getDashboardData();

weatherBtn.setAttribute("disabled", "");

search.addEventListener("input", (e) => {
  filterObj.search = e.target.value;
  filterObj.page = 1;
  printPlants();
});

filter.addEventListener("change", (e) => {
  filterObj.filter = e.target.value;
  filterObj.page = 1;
  printPlants();
});

sortOption.addEventListener("change", (e) => {
  filterObj.sort = e.target.value;
  filterObj.page = 1;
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

  if (e.target.closest(".delete-btn")) {
    id = e.target.closest(".plant").dataset.id;
    showModale(deleteSection);
  }

  if (e.target.closest(".edit-btn")) {
    const plant = e.target.closest(".plant");
    id = e.target.closest(".plant").dataset.id;

    let oldData = {
      name: plant.querySelector(".plant-name").textContent,
      scientificName: plant.querySelector(".scientific-name").textContent,
      category: plant.querySelector(".plant-category").textContent,
      exposition: plant.querySelector(".exposition").textContent,
      watering: plant.querySelector(".watering").textContent,
      quantity: plant.querySelector(".quantity").textContent,
      price: plant.querySelector(".price").textContent,
      image: plant.querySelector(".plant-img").textContent,
    };

    showModale(modifySection);
    fillmodale(oldData);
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

addForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData.entries());

  const invalidName = document.querySelector("#invalid-name-add");
  const invalidScienName = document.querySelector(
    "#invalid-scientific-name-add",
  );
  const invalidCategory = document.querySelector("#invalid-category-add");
  const invalidExposition = document.querySelector("#invalid-exposition-add");
  const invalidQuantity = document.querySelector("#invalid-quantity-add");
  const invalidPrice = document.querySelector("#invalid-price-add");
  const invalidWatering = document.querySelector("#invalid-watering-add");
  const invalidUrlImage = document.querySelector("#invalid-url-add");

  let form = "add";

  let regexGood = checkRegex(
    data,
    form,
    invalidName,
    invalidScienName,
    invalidCategory,
    invalidExposition,
    invalidQuantity,
    invalidPrice,
    invalidWatering,
    invalidUrlImage,
  );

  if (regexGood) {
    addPlant(data);

    printPlants();

    hideModale(addSection);
  }
});

closeDeleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    hideModale(deleteSection);
    id = null;
  });
});

deleteForm.addEventListener("submit", (e) => {
  e.preventDefault();

  deletePlant(id);

  printPlants();

  hideModale(deleteSection);

  id = null;
});

closeModifyBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    hideModale(modifySection);
    id = null;
  });
});

modifyForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData.entries());

  const invalidName = document.querySelector("#invalid-name-modify");
  const invalidScienName = document.querySelector(
    "#invalid-scientific-name-modify",
  );
  const invalidCategory = document.querySelector("#invalid-category-modify");
  const invalidExposition = document.querySelector(
    "#invalid-exposition-modify",
  );
  const invalidQuantity = document.querySelector("#invalid-quantity-modify");
  const invalidPrice = document.querySelector("#invalid-price-modify");
  const invalidWatering = document.querySelector("#invalid-watering-modify");
  const invalidUrlImage = document.querySelector("#invalid-url-modify");

  let form = "modify";

  let regexGood = checkRegex(
    data,
    form,
    invalidName,
    invalidScienName,
    invalidCategory,
    invalidExposition,
    invalidQuantity,
    invalidPrice,
    invalidWatering,
    invalidUrlImage,
  );

  if (regexGood) {
    modifyPlant(data, id);

    printPlants();

    hideModale(modifySection);

    id = null;
  }
});

document.querySelector("#prv-page").addEventListener("click", () => {
  filterObj.page--;
  printPlants();
});

document.querySelector("#nxt-page").addEventListener("click", () => {
  filterObj.page++;
  printPlants();
});
