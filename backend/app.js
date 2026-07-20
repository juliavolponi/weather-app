require('dotenv').config();
const express = require("express");
const app = express();
app.use(express.json());
const weather = require('./routes/weather');
const favorites = require('./routes/favorites');

app.use('/weather', weather);
app.use('/favorites', favorites);

const PORT = 3000;

app.listen(PORT, (error) => {

    if(error) {x
        throw error;
    }

    console.log("first express app")

})

module.exports = app;
