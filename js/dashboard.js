import { getPlants } from "./api.js";

export async function getDashboardData() {
  const plants = await getPlants();
  let references = 0;
  let inStock = 0;
  let totalValue = 0;

  for (const plant of plants) {
    if (plant.quantity > 0) {
      references += 1;
    }
    inStock += plant.quantity;
    totalValue += plant.price;
  }

  document.querySelector("#total-types").textContent = references;
  document.querySelector("#total-quantity").textContent = inStock;
  document.querySelector("#total-value").textContent = totalValue.toFixed(2);
}
