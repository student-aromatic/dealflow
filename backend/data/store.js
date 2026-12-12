const mongoose = require('mongoose');
const Company = require('../models/Company');
const Connection = require('../models/Connection');
const { getSeedCompanies, INITIAL_CONNECTIONS } = require('./seedCompanies');

let useMongo = false;
let memoryCompanies = [];
let memoryConnections = [];

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

async function initStore() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/dealflow';
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
    useMongo = true;
    console.log('[DB] Connected to MongoDB');

    const count = await Company.countDocuments();
    if (count === 0) {
      const seed = getSeedCompanies();
      await Company.insertMany(seed);
      console.log(`[DB] Auto-seeded ${seed.length} companies into MongoDB`);
    }

    const connCount = await Connection.countDocuments();
    if (connCount === 0) {
      await Connection.insertMany(INITIAL_CONNECTIONS);
      console.log(`[DB] Auto-seeded ${INITIAL_CONNECTIONS.length} sample connections into MongoDB`);
    }
  } catch (err) {
    useMongo = false;
    memoryCompanies = clone(getSeedCompanies());
    memoryConnections = clone(INITIAL_CONNECTIONS).map((c, idx) => ({
      ...c,
      createdAt: new Date(Date.now() - (idx + 1) * 3600 * 1000 * 6).toISOString(),
      updatedAt: new Date(Date.now() - (idx + 1) * 3600 * 1000 * 2).toISOString()
    }));
    console.log(
      `[DB] MongoDB unreachable (${err.message}). Running seamless in-memory fallback with ${memoryCompanies.length} companies.`
    );
  }
}

function getStorageMode() {
  return useMongo ? 'mongodb' : 'in-memory';
}

async function getAllCompanies() {
  if (useMongo) {
    return Company.find({}).sort({ id: 1 }).lean();
  }
  return clone(memoryCompanies);
}

async function getCompanyById(id) {
  if (useMongo) {
    return Company.findOne({ id }).lean();
  }
  const found = memoryCompanies.find((c) => c.id === id);
  return found ? clone(found) : null;
}

async function updateCompanyById(id, patch) {
  if (useMongo) {
    return Company.findOneAndUpdate({ id }, { $set: patch }, { new: true }).lean();
  }
  const idx = memoryCompanies.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  memoryCompanies[idx] = { ...memoryCompanies[idx], ...patch };
  return clone(memoryCompanies[idx]);
}

async function getConnectionsForCompany(companyId) {
  if (useMongo) {
    if (!companyId) {
      return Connection.find({}).sort({ createdAt: -1 }).lean();
    }
    return Connection.find({
      $or: [{ fromCompanyId: companyId }, { toCompanyId: companyId }]
    })
      .sort({ createdAt: -1 })
      .lean();
  }

  const list = companyId
    ? memoryConnections.filter((c) => c.fromCompanyId === companyId || c.toCompanyId === companyId)
    : memoryConnections;

  return clone(list).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

async function createConnection(data) {
  const doc = {
    id: `conn-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    fromCompanyId: data.fromCompanyId,
    fromCompanyName: data.fromCompanyName,
    fromLocation: data.fromLocation || '',
    toCompanyId: data.toCompanyId,
    toCompanyName: data.toCompanyName,
    toLocation: data.toLocation || '',
    matchType: data.matchType || 'need',
    matchScore: data.matchScore || 0,
    matchReason: data.matchReason || 'Qualified B2B match',
    matchedItem: data.matchedItem || '',
    passedConstraints: data.passedConstraints || [],
    message: data.message,
    status: data.status || 'Requested'
  };

  if (useMongo) {
    const created = await Connection.create(doc);
    return created.toObject();
  }

  const now = new Date().toISOString();
  const saved = { ...doc, createdAt: now, updatedAt: now };
  memoryConnections.unshift(saved);
  return clone(saved);
}

async function updateConnectionStatus(id, status) {
  if (useMongo) {
    return Connection.findOneAndUpdate({ id }, { $set: { status } }, { new: true }).lean();
  }
  const idx = memoryConnections.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  memoryConnections[idx] = {
    ...memoryConnections[idx],
    status,
    updatedAt: new Date().toISOString()
  };
  return clone(memoryConnections[idx]);
}

module.exports = {
  initStore,
  getStorageMode,
  getAllCompanies,
  getCompanyById,
  updateCompanyById,
  getConnectionsForCompany,
  createConnection,
  updateConnectionStatus
};
