import express from 'express';
import { crawlLatestVideo } from './crawler.js';
import { loadCache, saveCache } from './cache.js';

const app = express();

const CACHE_MINUTES =
  Number(process.env.CACHE_MINUTES || 5);

app.get('/latest', async (req, res) => {
  try {
    const cache = loadCache();

    const now = Date.now();

    if (
      cache &&
      now - cache.updatedAt <
        CACHE_MINUTES * 60 * 1000
    ) {
      return res.json({
        source: 'cache',
        data: cache.data
      });
    }

    const username =
      process.env.TIKTOK_USERNAME;

    const latest =
      await crawlLatestVideo(username);

    saveCache({
      updatedAt: now,
      data: latest
    });

    res.json({
      source: 'crawler',
      data: latest
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: true,
      message: err.message
    });
  }
});

export default app;
