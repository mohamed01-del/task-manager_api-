const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    // Création d'une base de données MongoDB en mémoire
    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();

    const conn = await mongoose.connect(uri);
    console.log(`✅ Base de données (en mémoire) connectée avec succès !`);
  } catch (error) {
    console.error(`Erreur de connexion : ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
