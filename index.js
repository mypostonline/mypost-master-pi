require('dotenv').config();

const { resetGpio } = require('./src/gpio/gpio');
const { runApp } = require('./run');

void runApp();

process.on('SIGINT', () => {
    process.exit(0);
});

process.on('exit', (code) => {
    resetGpio();
});
