const apiKey = "fed5e6935700bbd1e23c9eeb9e7c5a4e";

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const loader = document.getElementById("loader");

  loader.style.display = "block";

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`,
    );

    const data = await response.json();

    if (data.cod != 200) {
      throw new Error(data.message);
    }

    document.getElementById("cityName").innerText =
      `${data.name}, ${data.sys.country}`;

    document.getElementById("temperature").innerText =
      `${Math.round(data.main.temp)}°C`;

    document.getElementById("description").innerText =
      data.weather[0].description;

    document.getElementById("humidity").innerText = `${data.main.humidity}%`;

    document.getElementById("wind").innerText = `${data.wind.speed} km/h`;

    document.getElementById("feelsLike").innerText =
      `${Math.round(data.main.feels_like)}°C`;

    document.getElementById("pressure").innerText = `${data.main.pressure} hPa`;

    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
  } catch (error) {
    alert(error.message);
  } finally {
    loader.style.display = "none";
  }
}

document
  .getElementById("cityInput")
  .addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      getWeather();
    }
  });
