const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    director: {
        type: String,
        required: true,
    },
    releaseYear: {
        type: Number,
        required: true,
    },
    genre: {
        type: String,
        enum: ['Action', 'Drama', 'Comedy', 'Horror', 'Sci-Fi'],
    },
    imdbRating: {
        type: Number,
        min: 0,
        max: 10,
    },
    isAvailable: {
        type: Boolean,
        default: true,
    },
});

const Movie = mongoose.model('Movie', movieSchema);

module.exports = Movie;