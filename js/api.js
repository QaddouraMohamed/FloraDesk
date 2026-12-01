export async function getPlants() {
  try {
    const res = await fetch("../plants.json");
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    return data.plants;
  } catch (error) {
    console.error(error.message);
    return [];
  }
}
