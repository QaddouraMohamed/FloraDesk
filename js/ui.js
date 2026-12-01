import { getPlants } from "./api.js";

export async function printPlants() {
  const container = document.querySelector("#articles-container");
  const template = document.querySelector("#articles-template");
  const plants = await getPlants();
  if (plants.length > 0) {
    container.innerHTML = "";
    for (const plant of plants) {
      const card = template.content.cloneNode(true);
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
  }
}
