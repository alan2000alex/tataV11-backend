const pgp = require("pg-promise")();

const connectionString = {
    host: process.env.DB_HOST,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    allowExitOnIdle: true
};

const db = pgp(connectionString);

module.exports = db;
