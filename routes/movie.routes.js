const express = require('express');
const Movie = require('../models/Movie');

const router = express.Router();

// 1.
router.get('/', async (req, res, next) => {
  try {
    const movies = await Movie.find();
    return res.status(200).json(movies);
  } catch (error) {
    return next(error);
  }
});

// 2.
router.get('/id/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);
    if (movie) {
      return res.status(200).json(movie);
    } else {
      return res.status(404).json('Película no encontrada con ese ID');
    }
  } catch (error) {
    return next(error);
  }
});

// 3. 
router.get('/title/:title', async (req, res, next) => {
  try {
    const { title } = req.params;
    const movie = await Movie.find({ title: new RegExp(title, 'i') });
    if (movie.length > 0) {
      return res.status(200).json(movie);
    } else {
      return res.status(404).json('Película no encontrada con ese título');
    }
  } catch (error) {
    return next(error);
  }
});

// 4. 
router.get('/genre/:genre', async (req, res, next) => {
  try {
    const { genre } = req.params;
    const movies = await Movie.find({ genre: new RegExp(genre, 'i') });
    if (movies.length > 0) {
      return res.status(200).json(movies);
    } else {
      return res.status(404).json('No hay películas de ese género');
    }
  } catch (error) {
    return next(error);
  }
});

// 5. 
router.get('/year/:year', async (req, res, next) => {
  try {
    const { year } = req.params;
    const movies = await Movie.find({ year: { $gte: year } });
    if (movies.length > 0) {
      return res.status(200).json(movies);
    } else {
      return res
        .status(404)
        .json(`No hay películas estrenadas a partir de ${year}`);
    }
  } catch (error) {
    return next(error);
  }
});

// 6. 
router.post('/create', async (req, res, next) => {
  try {
    const newMovie = new Movie({
      title: req.body.title,
      director: req.body.director,
      year: req.body.year,
      genre: req.body.genre,
    });

    const createdMovie = await newMovie.save();
    return res.status(201).json(createdMovie);
  } catch (error) {
    return next(error);
  }
});

// 7. 
router.put('/edit/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const movieModify = new Movie(req.body);
    movieModify._id = id;

    const movieUpdated = await Movie.findByIdAndUpdate(id, movieModify, {
      new: true,
    });
    return res.status(200).json(movieUpdated);
  } catch (error) {
    return next(error);
  }
});

// 8. 
router.delete('/delete/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const movieDeleted = await Movie.findByIdAndDelete(id);
    if (movieDeleted) {
      return res.status(200).json('Película eliminada correctamente');
    } else {
      return res.status(404).json('Película no encontrada');
    }
  } catch (error) {
    return next(error);
  }
});

module.exports = router;