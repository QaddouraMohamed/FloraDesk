import { printPlants } from "./ui.js";
import { getDashboardData } from "./dashboard.js";

export const filterObj = { search: "", filter: "", page: 1 };

const search = document.querySelector("#search");
const filter = document.querySelector("#category");
printPlants();

getDashboardData();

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
