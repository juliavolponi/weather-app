require('dotenv').config();
const express = require("express");
const app = express();
app.use(express.json());
const weather = require('./routes/weather');
const favorites = require('./routes/favorites');

app.use('/weather', weather);
app.use('/favorites', favorites);

module.exports = app;
