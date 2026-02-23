const request = require('request');

const forecast = ({ lat, lon }, callback) => {
  const url = `https://api.weatherstack.com/current?access_key=2905f63685673fc0127e12413e54ab4e&query=${lat},${lon}`;

  request({ url: url, json: true }, (error, response) => {
    if (error) {
      callback('Unable to connect to weather service!', undefined);
    } else if (response.body.error) {
      callback('Unable to find location', undefined);
    } else {
      callback(undefined, {
        city: response.body.location.name,
        country: response.body.location.country,
        lat: response.body.location.lat,
        lon: response.body.location.lon,
        temperature: response.body.current.temperature,
        humidity: response.body.current.humidity,
        description: response.body.current.weather_descriptions[0],
      });
    }
  });
};

module.exports = forecast;
