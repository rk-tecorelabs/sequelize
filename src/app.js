const express = require('express');
const cors = require('express');
const morgan = require('morgan');
const helmet = require('helmet');

const app = express();

const routes = require('./routes/index');
const { error } = require('./utils/response');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({ origin: '*' }));
app.use(helmet());
app.use(morgan('dev'));

app.get('/', (req, res) => {
    res.send('The server is running');
})

app.use("/api/v1", routes);

// Global Error Handler
app.use((err, req, res, next) => {
    console.error("Unhandled Error: ", err);

    return error(res, { message: err.message || "Internal Server Error", status: 500 });
});

module.exports = app;