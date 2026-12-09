import { getPlants } from "./api.js";

const plants = await getPlants();

export function checkRegex(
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
) {
  //---------regex consts
  const nameRegex = /^\p{L}[\p{L}\p{M}\p{N}]*(?:[ '’-][\p{L}\p{M}\p{N}]+)*$/u;
  const quantityRegex = /^(0|[1-9]\d*)$/;
  const priceRegex = /^\+?(?:\d+\.?\d*|\.\d+)$/;
  const imageRegex =
    /^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+\/[^\s?#]+(?:\?[^\s#]*)?$/i;
  let check = true;

  // name
  if (!data[`name-${form}`] || !nameRegex.test(data[`name-${form}`])) {
    invalidName.classList.remove("hidden");
    check = false;
  } else {
    invalidName.classList.add("hidden");
  }

  // scientific name
  if (
    !data[`scientific-name-${form}`] ||
    !nameRegex.test(data[`scientific-name-${form}`])
  ) {
    invalidScienName.classList.remove("hidden");
    check = false;
  } else {
    invalidScienName.classList.add("hidden");
  }

  // category
  if (!data[`category-${form}`]) {
    invalidCategory.classList.remove("hidden");
    check = false;
  } else {
    invalidCategory.classList.add("hidden");
  }

  // exposition
  if (!data[`exposition-${form}`]) {
    invalidExposition.classList.remove("hidden");
    check = false;
  } else {
    invalidExposition.classList.add("hidden");
  }

  // quantity
  if (
    !data[`quantity-${form}`] ||
    !quantityRegex.test(data[`quantity-${form}`])
  ) {
    invalidQuantity.classList.remove("hidden");
    check = false;
  } else {
    invalidQuantity.classList.add("hidden");
  }

  // price
  if (!data[`price-${form}`] || !priceRegex.test(data[`price-${form}`])) {
    invalidPrice.classList.remove("hidden");
    check = false;
  } else {
    invalidPrice.classList.add("hidden");
  }

  // watering
  if (!data[`watering-${form}`]) {
    invalidWatering.classList.remove("hidden");
    check = false;
  } else {
    invalidWatering.classList.add("hidden");
  }

  if (data[`url-img-${form}`] && !imageRegex.test(url)) {
    invalidUrlImage.classList.remove("hidden");
    check = false;
  } else {
    invalidUrlImage.classList.add("hidden");
  }

  return check;
}

export function fillmodale(oldData) {
  document.querySelector("#name-modify").value = oldData.name;
  document.querySelector("#scientific-name-modify").value =
    oldData.scientificName;
  document.querySelector("#category-modify").value = oldData.category;
  document.querySelector("#exposition-modify").value = oldData.exposition;
  document.querySelector("#quantity-modify").value = oldData.quantity;
  document.querySelector("#price-modify").value = oldData.price;
  document.querySelector("#watering-modify").value = oldData.watering;
}

export function addPlant(data) {
  let id = 0;
  if (plants.length > 0) {
    id = plants[plants.length - 1].id + 1;
  }
  const newPlant = {
    id: id,
    name: data["name-add"],
    scientificName: data["scientific-name-add"],
    category: data["category-add"],
    exposition: data["exposition-add"],
    watering: data["watering-add"],
    quantity: data["quantity-add"],
    price: data["price-add"],
    image: data["url-img-add"],
  };
  plants.push(newPlant);
  localStorage.setItem("plants", JSON.stringify(plants));
}

export function deletePlant(id) {
  for (const plant of plants) {
    if (plant.id === Number(id)) {
      plants.splice(plants.indexOf(plant), 1);
      localStorage.setItem("plants", JSON.stringify(plants));
      break;
    }
  }
}

export function modifyPlant(data, id) {
  for (const plant of plants) {
    if (plant.id === Number(id)) {
      plant.name = data["name-modify"];
      plant.scientificName = data["scientific-name-modify"];
      plant.category = data["category-modify"];
      plant.exposition = data["exposition-modify"];
      plant.watering = data["watering-modify"];
      plant.quantity = data["quantity-modify"];
      plant.price = data["price-modify"];
    }
  }
  localStorage.setItem("plants", JSON.stringify(plants));
}
