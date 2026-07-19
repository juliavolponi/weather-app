const express = require('express');
const router = express.Router();
const db = require('../db');

// getting the favorite cities sent by the user
router.post('/', (req, res) => {

    const city = req.body.city;

    db.run(`INSERT INTO favorites (city) VALUES (?)`, [city], (error) => {
        if (error) {
            throw error
        }
        res.json({message: "City added to favorites"});
    })
})

//  user requesting the favorites cities
router.get('/', (req, res) => {
    db.all(`SELECT * FROM favorites`, [], (error, rows) => {

        if (error) {
            throw error
        } else {
            res.json(rows)
        }
    })
})

// deleting data inside favorite cities
router.delete('/:id', (req, res) => {
    const deleteCity = req.params.id
db.run(`DELETE FROM favorites WHERE id = ?`, [deleteCity], (error) => {

    if (error) {
        throw error
    }

    res.json({message: 'City deleted'})

});
});

module.exports = router;