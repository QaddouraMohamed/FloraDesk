export async function getPlants() {
  const storedPlants = JSON.parse(localStorage.getItem("plants")) || [];
  if (storedPlants.length > 0) {
    return storedPlants;
  } else {
    try {
      const res = await fetch("../plants.json");
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      localStorage.setItem("plants", JSON.stringify(data.plants));
      return data.plants;
    } catch (error) {
      console.error(error.message);
      return [];
    }
  }
}

export async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=10&language=en&format=json&countryCode=MA`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    const cities = await res.json();
    if (cities.results) {
      return {
        city: cities.results[0].name,
        latitude: cities.results[0].latitude,
        longitude: cities.results[0].longitude,
      };
    } else {
      return "not found";
    }
  } catch (error) {
    console.error(error.message);
    document.querySelector("#city-not-found").textContent = error.message;
  }
}

export async function getWeather(coordinates) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&current=precipitation,temperature_2m,weather_code,wind_speed_10m&timezone=auto`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    const weather = await res.json();
    return weather;
  } catch (error) {
    console.error(error.message);
    document.querySelector("#city-not-found").textContent = error.message;
  }
}
