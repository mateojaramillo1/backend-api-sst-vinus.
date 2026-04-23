const { MongoClient } = require("mongodb");

let client;
let db;

function getDbNameFromUri(uri) {
  try {
    const parsed = new URL(uri);
    const dbName = (parsed.pathname || "").replace("/", "").trim();
    return dbName || "sst_vinus";
  } catch (error) {
    return "sst_vinus";
  }
}

async function getDb() {
  if (db) {
    return db;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI no configurado en variables de entorno");
  }

  client = new MongoClient(uri);
  await client.connect();

  const dbName = process.env.MONGODB_DB || getDbNameFromUri(uri);
  db = client.db(dbName);

  // Email unico para evitar cuentas duplicadas.
  await db.collection("users").createIndex({ email: 1 }, { unique: true });

  return db;
}

module.exports = { getDb };

