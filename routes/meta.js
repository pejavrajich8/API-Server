const express = require('express');
const router = express.Router();
const { readJSON } = require('../utils/fileHelpers');

const CARDS_FILE = './data/cards.json';

// GET /sets
router.get('/sets', (req, res, next) => {
  try {
    const cards = readJSON(CARDS_FILE);
    const sets = [...new Set(cards.map((c) => c.set).filter(Boolean))];
    res.json({ sets });
  } catch (err) {
    next(err);
  }
});

// GET /types
router.get('/types', (req, res, next) => {
  try {
    const cards = readJSON(CARDS_FILE);
    const types = [...new Set(cards.map((c) => c.type).filter(Boolean))];
    res.json({ types });
  } catch (err) {
    next(err);
  }
});

// GET /rarities
router.get('/rarities', (req, res, next) => {
  try {
    const cards = readJSON(CARDS_FILE);
    const rarities = [...new Set(cards.map((c) => c.rarity).filter(Boolean))];
    res.json({ rarities });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
