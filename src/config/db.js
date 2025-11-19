const { Sequelize } = require("sequelize");
const env = require("./env");

const db = new Sequelize(
    env.DB_NAME,
    env.DB_USER,
    env.DB_PASS,
    {
        host: env.DB_HOST,
        port: env.DB_PORT,
        dialect: 'postgres',
        logging: true,         // turn on for debugging
        pool: {
            max: 10,
            min: 0,
            idle: 10000
        }
    }
);

module.exports = db;