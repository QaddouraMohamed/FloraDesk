import { getPlants } from "./api.js";

const plants = await getPlants();

export function checkRegex(
  name,
  nameInvalid,
  scienName,
  scienNameInvalid,
  url,
  urlInvalid,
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

  if (!url.value) {
    urlInvalid.classList.add("hidden");
  } else if (!imageRegex.test(url.value) && url.value) {
    urlInvalid.classList.remove("hidden");
  } else if (imageRegex.test(url.value)) {
    urlInvalid.classList.add("hidden");
  }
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
