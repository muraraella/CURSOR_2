/*
 * Use a lowercase DB name in the path. On many Windows MongoDB setups mixed case
 * (e.g. /EPMS vs /epms) triggers: DatabaseDifferCase (code 13297).
 */
const DEFAULT_URI = "mongodb://127.0.0.1:27017/epms";

/** Same URI used by Mongoose and connect-mongo (session store). */
function getMongoUri() {
  const fromEnv =
    process.env.MONGODB_URI?.trim() || process.env.MONGO_URI?.trim() || "";
  return fromEnv || DEFAULT_URI;
}

module.exports = getMongoUri;
