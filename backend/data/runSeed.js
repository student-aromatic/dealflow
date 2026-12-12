require('dotenv').config();
const mongoose = require('mongoose');
const Company = require('../models/Company');
const Connection = require('../models/Connection');
const { getSeedCompanies, INITIAL_CONNECTIONS } = require('./seedCompanies');

async function seedDatabase() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/dealflow';
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    const companies = getSeedCompanies();

    await Company.deleteMany({});
    await Company.insertMany(companies);

    await Connection.deleteMany({});
    await Connection.insertMany(INITIAL_CONNECTIONS);

    console.log(`Seeded ${companies.length} companies and ${INITIAL_CONNECTIONS.length} connections into MongoDB.`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('MongoDB seed failed:', err.message);
    console.log('Note: The server includes an automatic in-memory fallback with the exact same 100 companies.');
    process.exit(1);
  }
}

seedDatabase();
