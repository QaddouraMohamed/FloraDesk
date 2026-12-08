import { getPlants } from "./api.js";
import { filterObj } from "./main.js";
import { getDashboardData } from "./dashboard.js";

const sortingOptions = {
  "name-asc": (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  "quantity-asc": (a, b) => a.quantity - b.quantity,
  "quantity-desc": (a, b) => b.quantity - a.quantity,
};

export async function printPlants() {
  const container = document.querySelector("#articles-container");
  const template = document.querySelector("#articles-template");

  const filtred = await filterPlants();
  const per_page = 8;
  const totalPages = Math.ceil(filtred.length / per_page);
  const start = (filterObj.page - 1) * per_page;
  const plants_to_show = filtred.slice(start, start + per_page);

  container.innerHTML = "";
  if (filtred.length > 0) {
    for (const plant of plants_to_show) {
      const card = template.content.cloneNode(true);
      card.querySelector(".plant").dataset.id = plant.id;
      if (plant.quantity == 0) {
        card.querySelector(".stock-vide").classList.remove("hidden");
      } else if (plant.quantity <= 5) {
        card.querySelector(".stock-critic").classList.remove("hidden");
      }
      card.querySelector(".plant-category").textContent = plant.category;
      card.querySelector(".plant-img").style.backgroundImage =
        `url(${plant.image})`;
      card.querySelector(".plant-name").textContent = plant.name;
      card.querySelector(".scientific-name").textContent = plant.scientificName;
      card.querySelector(".exposition").textContent = plant.exposition;
      card.querySelector(".watering").textContent = plant.watering;
      card.querySelector(".quantity").textContent = plant.quantity;
      card.querySelector(".price").textContent = plant.price;

      container.append(card);
    }
    document.querySelector("#items-of").textContent = filterObj.page;
    document.querySelector("#items-from").textContent = totalPages;
    document.querySelector("#prv-page").disabled = filterObj.page === 1;
    document.querySelector("#nxt-page").disabled =
      filterObj.page === totalPages;
  }
  if (filtred.length === 0) {
    const emptyTemplate = document
      .querySelector("#empty-template")
      .content.cloneNode(true);
    container.append(emptyTemplate);
  }
  getDashboardData();
}

export async function filterPlants() {
  const plants = await sortPlants(filterObj.sort);
  const filtred = plants.filter((plant) => {
    return (
      (plant.name
        .toLowerCase()
        .includes(filterObj.search.toLowerCase().trim()) ||
        plant.scientificName
          .toLowerCase()
          .includes(filterObj.search.toLowerCase().trim())) &&
      (filterObj.filter === "" || plant.category === filterObj.filter)
    );
  });
  return filtred;
}

export async function sortPlants(option) {
  const plants = await getPlants();
  const compare = sortingOptions[option];
  return compare ? plants.toSorted(compare) : plants;
}

export function weatherLoader() {
  const weatherContainer = document.querySelector("#weather");

  document.querySelector("#city-not-found").classList.add("hidden");
  document.querySelector("#empty").classList.add("hidden");
  weatherContainer.classList.remove("hidden");
  weatherContainer.innerHTML =
    '<i class="fa-solid fa-sun fa-spin text-4xl font-bold"></i>';
}

export function showModale(section) {
  section.classList.remove("hidden");
}

export function hideModale(section) {
  section.classList.add("hidden");
}
