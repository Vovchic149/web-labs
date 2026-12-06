// Endpoint сенсорів. Тестові дані лежать у data/sensors.json (структура відповіді
// така сама, як у MockAPI /api/v1/sensors). Для MockAPI замініть значення на
// "https://YOUR_PROJECT.mockapi.io/api/v1/sensors".
const API_URL = "./data/sensors.json";

async function loadSensors() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const sensors = await response.json();
    renderSensors(sensors);
  } catch (error) {
    console.error("Не вдалося завантажити сенсори:", error);
    const container = document.querySelector("#sensors-list");
    container.innerHTML = '<p class="sensors__message">Не вдалося завантажити дані.</p>';
  }
}

function renderSensors(sensors) {
  const container = document.querySelector("#sensors-list");
  container.innerHTML = "";

  sensors.forEach((sensor) => {
    const card = document.createElement("article");
    card.classList.add("sensor-card");
    card.innerHTML = `
      <h3>${sensor.name}</h3>
      <p>Район: ${sensor.district}</p>
      <p>Рівень шуму: ${sensor.noiseLevel} дБ</p>
      <p>Статус: ${sensor.status}</p>
    `;
    container.append(card);
  });
}

loadSensors();
