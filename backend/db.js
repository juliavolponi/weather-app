const sqlite3 = require("sqlite3");
const db = new sqlite3.Database('weather.db', (error) => {
    if (error) {
        throw error
    }
    console.log("database working succcesfully")
});

db.run(`
CREATE TABLE IF NOT EXISTS favorites (
    id iNTEGER PRIMARY KEY,
    city TEXT
)
`, (error) => {
    if (error) {
        throw error
    } 
    console.log('favorite database working')
})

module.exports = db;