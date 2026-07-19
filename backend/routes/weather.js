const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();

router.get('/', async(req, res) => {

    const api = process.env.OPENWEATHER_API_KEY;
    const city = req.query.city || 'Galway';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api}`

    try{
        const response = await axios.get(url);
        res.json(response.data);
    } catch(error) {
        if((error.response.status) === 404) {
            res.status(404).json({error:"City not found. Please search again"})
        } else {
            res.status(500).json({error: "Could not fetch weather data"});
        }
    }
});

module.exports = router;