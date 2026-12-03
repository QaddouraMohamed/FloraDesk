const weatherContainer = document.querySelector("#weather");

export function printWeather(weather) {
  const temperatureAdvices = [
    {
      max: 0,
      message:
        "Gel : protéger les plantes sensibles avec un voile d'hivernage et rentrer les pots.",
    },
    {
      max: 8,
      message: "Froid : réduire l'arrosage et protéger les jeunes plants.",
    },
    {
      max: 18,
      message:
        "Températures fraîches : arrosage modéré, vérifier l'humidité du sol.",
    },
    { max: 28, message: "Conditions idéales : arrosage normal." },
    {
      max: 35,
      message:
        "Chaleur : arroser tôt le matin ou en fin de journée et pailler le sol.",
    },
    {
      max: 40,
      message: "Forte chaleur : augmenter l'arrosage des jeunes plants.",
    },
    {
      max: Infinity,
      message:
        "Canicule : ombrager les plantes, arroser matin et soir, éviter de rempoter.",
    },
  ];
  const tempAdvice = temperatureAdvices.find(
    (adv) => weather.current.temperature_2m < adv.max,
  );

  weatherContainer.classList.remove("hidden");
  weatherContainer.innerHTML = `        
        <p class="text-xl font-bold">${weather.current.temperature_2m}&deg;C</p>
        <span>
            <p>Vent: ${weather.current.wind_speed_10m} km/h</p>
            <p>Pluie: ${weather.current.precipitation} mm</p>
        </span>
        <p id="advice" class="text-sm">
          ${tempAdvice.message}
        </p>`;
}

export function checkCity() {
  const city = document.querySelector("#city");
  const invalidCityName = document.querySelector("#invalid-city-name");
  const cityNotFound = document.querySelector("#city-not-found");
  const weatherBtn = document.querySelector("#weather-btn");
  const empty = document.querySelector("#empty");

  const cityRegex = /^[\p{L}\p{M}]+(?:[ '’-][\p{L}\p{M}]+)*$/u;

  if (city.value === "") {
    weatherContainer.classList.add("hidden");
    empty.classList.remove("hidden");
    invalidCityName.classList.add("hidden");
    cityNotFound.classList.add("hidden");
    weatherBtn.setAttribute("disabled", "");
  } else if (!cityRegex.test(city.value) && city) {
    invalidCityName.classList.remove("hidden");
    cityNotFound.classList.add("hidden");
    weatherBtn.setAttribute("disabled", "");
  } else if (cityRegex.test(city.value)) {
    invalidCityName.classList.add("hidden");
    weatherBtn.removeAttribute("disabled", "");
  }
}
