import { getPlants } from "./api.js";

const plants = await getPlants();

export function checkRegex(
  name,
  nameInvalid,
  scienName,
  scienNameInvalid,
  // url,
  // urlInvalid,
) {
  //---------regex consts
  const nameRegex = /^\p{L}[\p{L}\p{M}\p{N}]*(?:[ '’-][\p{L}\p{M}\p{N}]+)*$/u;
  //   const scienNameRegex = /^[A-Z][a-z]+(?: [a-z]+(?:-[a-z]+)?){1,3}$/;
  const imageRegex =
    /^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+\/[^\s?#]+(?:\?[^\s#]*)?$/i;

  if (!nameRegex.test(name.value) && name.value) {
    nameInvalid.classList.remove("hidden");
  } else if (nameRegex.test(name.value)) {
    nameInvalid.classList.add("hidden");
  }

  if (!nameRegex.test(scienName.value) && scienName.value) {
    scienNameInvalid.classList.remove("hidden");
  } else if (nameRegex.test(scienName.value)) {
    scienNameInvalid.classList.add("hidden");
  }

  // if (!url) {
  //   urlInvalid.classList.add("hidden");
  // } else if (!imageRegex.test(url.value) && url.value) {
  //   urlInvalid.classList.remove("hidden");
  // } else if (imageRegex.test(url.value)) {
  //   urlInvalid.classList.add("hidden");
  // }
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
