import fs from 'fs';

const CACHE_FILE = './data/cache.json';

export function loadCache() {
  try {
    if (!fs.existsSync(CACHE_FILE)) {
      return null;
    }

    return JSON.parse(
      fs.readFileSync(CACHE_FILE, 'utf8')
    );
  } catch (err) {
    console.error(err);
    return null;
  }
}

export function saveCache(data) {
  fs.writeFileSync(
    CACHE_FILE,
    JSON.stringify(data, null, 2)
  );
}