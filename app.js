require('dotenv').config({ quiet: true });

const http = require('http');
const API_KEY = process.env.WEATHER_API_KEY;
const city = process.argv[2];

if (!city) {
  console.log('Укажите город: node app.js Moscow');
  process.exit(1);
}
if (!API_KEY) {
  console.log('Не задан WEATHER_API_KEY в .env');
  process.exit(1);
}

const path = `/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ru`;

http.get(
  {
    host: 'api.openweathermap.org',
    path: path,
    port: 80,
  },
  (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    res.on('end', () => {
      try {
        const weather = JSON.parse(data);
        if (res.statusCode !== 200) {
          console.log('Ошибка API:', weather.message);
          return;
        }
        console.log(`Город: ${weather.name}`);
        console.log(`Температура: ${weather.main.temp}°C`);
        console.log(`Ощущается как: ${weather.main.feels_like}°C`);
        console.log(`Описание: ${weather.weather[0].description}`);
        console.log(`Влажность: ${weather.main.humidity}%`);
        console.log(`Ветер: ${weather.wind.speed} м/с`);
      } catch (err) {
        console.log('Ошибка разбора ответа');
      }
    });
  }
).on('error', (err) => {
  console.log('Ошибка запроса:', err.message);
});