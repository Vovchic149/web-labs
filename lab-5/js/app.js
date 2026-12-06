import { NoiseSensor, MobileNoiseSensor } from './models/NoiseSensor.js';
import { NoiseMeasurement } from './models/NoiseMeasurement.js';
import { MonitoringSystem } from './services/MonitoringSystem.js';

const sensorsData = [
  { id: 'NS-01', district: 'Галицький', location: 'просп. Свободи', noiseLevel: 58 },
  { id: 'NS-02', district: 'Франківський', location: 'вул. Наукова', noiseLevel: 74 },
  { id: 'NS-03', district: 'Шевченківський', location: 'просп. Чорновола', noiseLevel: 83 }
];

const STATUS_LABELS = {
  normal: 'Норма',
  warning: 'Попередження',
  critical: 'Критичний'
};

const system = new MonitoringSystem();
sensorsData.map(data => NoiseSensor.fromObject(data)).forEach(sensor => system.addSensor(sensor));
system.addSensor(new MobileNoiseSensor('NS-04', 'Галицький', 'пл. Ринок', 49, 15));

function renderSensorCard(sensor) {
  const status = sensor.getStatus();
  const card = document.createElement('article');
  card.className = `sensor-card ${status}`;
  card.innerHTML = `
    <h3>${sensor.id}</h3>
    <p>Район: ${sensor.district}</p>
    <p>Адреса: ${sensor.location}</p>
    <p class="sensor-card__level">${sensor.noiseLevel} dB</p>
    <p class="sensor-card__status">${STATUS_LABELS[status]}</p>
  `;
  const form = document.createElement('form');
  form.className = 'sensor-card__form';
  form.innerHTML = `
    <label>Нове вимірювання, dB
      <input type="number" min="0" max="200" required>
    </label>
    <button class="button" type="submit">Додати</button>
  `;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = Number(form.querySelector('input').value);
    try {
      sensor.addMeasurement(new NoiseMeasurement(value));
      renderAll();
    } catch (error) {
      alert(error.message);
    }
  });
  card.append(form);
  return card;
}

function renderSummary() {
  const critical = system.getCriticalSensors();
  const average = system.getAverageNoiseLevel();
  const summary = document.getElementById('sensor-summary');
  summary.textContent = `Датчиків: ${system.sensors.length}. Середній рівень: ${average.toFixed(2)} dB. Критичних: ${critical.length}.`;
}

function renderAll() {
  const list = document.getElementById('sensor-list');
  list.replaceChildren(...system.sensors.map(renderSensorCard));
  renderSummary();
}

renderAll();

window.system = system;
