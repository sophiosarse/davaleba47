var express = require('express');
var router = express.Router();
var Movie = require('../models/movieModel');

router.post('/', async (req, res) => {
    try {
        const movie = await Movie.create(req.body);
        res.status(201).json(movie);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const { minRating } = req.query;

        let filter = {};

        if (minRating) {
            filter.imdbRating = { $gt: Number(minRating) };
        }

        const movies = await Movie.find(filter).select('-__v');

        res.json(movies);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/top', async (req, res) => {
    try {
        const movies = await Movie.find({
            imdbRating: { $gt: 8 },
        }).select('-_id -__v');

        res.json(movies);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/filtered', async (req, res) => {
    try {
        const movies = await Movie.find({
            releaseYear: { $gt: 2010 },
            genre: { $in: ['Action', 'Drama'] },
        }).select('-_id -__v');

        res.json(movies);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const updatedMovie = await Movie.findByIdAndUpdate(
            req.params.id,
            { imdbRating: req.body.imdbRating },
            { new: true, runValidators: true }
        );

        if (!updatedMovie) {
            return res.status(404).json({ message: 'ფილმი ვერ მოიძებნა' });
        }

        res.json(updatedMovie);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const result = await Movie.deleteOne({ _id: req.params.id });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'ფილმი ვერ მოიძებნა' });
        }

        res.json({ message: 'ფილმი წარმატებით წაიშალა' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/add-sample', async (req, res) => {
    try {
        const oneMovie = await Movie.create({
            title: 'Inception',
            director: 'Christopher Nolan',
            releaseYear: 2010,
            genre: 'Sci-Fi',
            imdbRating: 8.8,
        });

        let manyMovies;
        try {
            manyMovies = await Movie.create([
                {
                    title: 'The Dark Knight',
                    director: 'Christopher Nolan',
                    releaseYear: 2008,
                    genre: 'Action',
                    imdbRating: 9.0,
                },
                {
                    title: 'Interstellar',
                    director: 'Christopher Nolan',
                    releaseYear: 2014,
                    genre: 'Drama',
                    imdbRating: 8.6,
                },
                {
                    title: 'Invalid Movie',
                    director: 'Test',
                    releaseYear: 2020,
                    genre: 'Comedy',
                    imdbRating: 12,
                },
            ]);
        } catch (err) {
            console.log(err.message);
        }

        res.json({
            oneMovie,
            message: 'Sample data added',
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;