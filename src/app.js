const path = require('path');
const express = require('express');
const hbs = require('hbs');
const geocode = require('./utils/geocode');
const forecast = require('./utils/forecast');

const app = express();
const port = process.env.PORT || 3000;

// Define pahts for Express config
const publicDirectoryPath = path.join(__dirname, '../public');
const viewsPath = path.join(__dirname, '../templates/views');
const partialsPath = path.join(__dirname, '../templates/partials');

// Setup handlebars engine and views location
app.set('view engine', 'hbs');
app.set('views', viewsPath);
hbs.registerPartials(partialsPath);

// Setup static directory to serve
app.use(express.static(publicDirectoryPath));

app.get('', (req, res) => {
  res.render('index', {
    title: 'Weather',
    author: 'Andres Garza',
  });
});

app.get('/about', (req, res) => {
  res.render('about', {
    title: 'About',
    author: 'Andres Garza',
  });
});

app.get('/help', (req, res) => {
  res.render('help', {
    title: 'Help',
    msg: 'This page is here to help',
    author: 'Andres Garza',
  });
});

app.get('/weather', (req, res) => {
  if (!req.query.address) {
    return res.send({
      error: 'You must provide an address!',
    });
  }

  geocode(req.query.address, (error, coordinates) => {
    if (error) {
      return res.send({
        error: error,
      });
    } else {
      forecast(coordinates, (error, weather) => {
        if (error) {
          return res.send({
            error: error,
          });
        } else {
          res.send(weather);
        }
      });
    }
  });
});

app.get('/products', (req, res) => {
  if (!req.query.search) {
    return res.send({
      error: 'You must provide a search term',
    });
  }
  res.send({
    products: [],
  });
});

app.get('/help/*', (req, res) => {
  res.render('error', {
    title: 'Error 404: Page not found',
    errorMsg: 'Help article not found',
    author: 'Andres Garza',
  });
});

app.get('*', (req, res) => {
  res.render('error', {
    title: 'Error 404: Page not found',
    errorMsg: 'Specified page does not exist',
    author: 'Andres Garza',
  });
});

app.listen(port, () => {
  console.log($`Server is up on port (${port})`);
});
