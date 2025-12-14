const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is not defined in .env');
}

mongoose
    .connect(`${MONGODB_URI}/mb_restaurant`)
    .then(() => {
        console.log('Mongoose connected to startup database');
    }).catch((err) => {
        console.error('Mongoose connection error:', err);
    })

module.exports = mongoose.connection;
