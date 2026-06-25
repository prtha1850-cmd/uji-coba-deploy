const {createPool} = require("mysql");
const db = createPool({
    port: 3306,
    host: "localhost",
    user: "root",
    password: "",
    database: "store_apagi",
    connectionLimit: 10,
});
module.exports = db;