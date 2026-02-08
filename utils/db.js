const mongoose = require('mongoose');

const urlDb = 'mongodb://localhost:27017/proyecto-movies';

const connect = async () => {
  try {
    await mongoose.connect(urlDb);
    console.log('Conectado a la base de datos con éxito');
  } catch (error) {
    console.error('Error al conectar con la base de datos:', error.message);
  }
};

module.exports = { connect };