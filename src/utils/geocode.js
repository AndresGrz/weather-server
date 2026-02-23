const request = require('request');

const geocode = (address, callback) => {
  const url = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(address)}&apiKey=4079d0ca9a044135b210fcd07cf0438f`;

  request({ url: url, json: true }, (error, response) => {
    if (error) {
      callback('Unable to connect to geocode service!', undefined);
    } else if (response.body.features.length === 0) {
      callback('Unable to find location, try another search.', undefined);
    } else {
      callback(undefined, {
        lat: response.body.features[0].properties.lat,
        lon: response.body.features[0].properties.lon,
      });
    }
  });
};

module.exports = geocode;
