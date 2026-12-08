import { filterPlants } from "./ui.js";

export async function getDashboardData() {
  const filtred = await filterPlants();

  let references = 0;
  let inStock = 0;
  let totalValue = 0;

  for (const plant of filtred) {
    if (plant.quantity > 0) {
      references += 1;
    }
    inStock += Number(plant.quantity);
    totalValue += plant.price * plant.quantity;
  }

  document.querySelector("#total-types").textContent = references;
  document.querySelector("#total-quantity").textContent = inStock;
  document.querySelector("#total-value").textContent = totalValue.toFixed(2);
}
