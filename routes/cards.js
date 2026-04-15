const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/auth');
const { readJSON, writeJSON } = require('../utils/fileHelpers');

const CARDS_FILE = './data/cards.json';

// GET /cards - retrieve all cards with optional equality filters
router.get('/', (req, res, next) => {
  try {
    let cards = readJSON(CARDS_FILE);
    const filters = req.query;

    if (Object.keys(filters).length > 0) {
      cards = cards.filter((card) =>
        Object.entries(filters).every(([key, value]) => String(card[key]) === value)
      );
    }

    res.json(cards);
  } catch (err) {
    next(err);
  }
});

// GET /cards/count - total number of cards
router.get('/count', (req, res, next) => {
  try {
    const cards = readJSON(CARDS_FILE);
    res.json({ count: cards.length });
  } catch (err) {
    next(err);
  }
});

// GET /cards/random - random card
router.get('/random', (req, res, next) => {
  try {
    const cards = readJSON(CARDS_FILE);
    if (cards.length === 0) {
      const err = new Error('No cards available.');
      err.status = 404;
      return next(err);
    }
    const card = cards[Math.floor(Math.random() * cards.length)];
    res.json(card);
  } catch (err) {
    next(err);
  }
});

// GET /cards/:id - get a single card by id
router.get('/:id', (req, res, next) => {
  try {
    const cards = readJSON(CARDS_FILE);
    const card = cards.find((c) => c.cardId === req.params.id);

    if (!card) {
      const err = new Error(`Card with id "${req.params.id}" not found.`);
      err.status = 404;
      return next(err);
    }

    res.json(card);
  } catch (err) {
    next(err);
  }
});

// POST /cards/create - create a new card (protected)
router.post('/create', authenticateToken, (req, res, next) => {
  try {
    const cards = readJSON(CARDS_FILE);
    const newCard = req.body;

    if (!newCard.cardId || !newCard.name) {
      const err = new Error('cardId and name are required.');
      err.status = 400;
      return next(err);
    }

    const duplicate = cards.find((c) => c.cardId === newCard.cardId);
    if (duplicate) {
      const err = new Error(`A card with cardId "${newCard.cardId}" already exists.`);
      err.status = 409;
      return next(err);
    }

    cards.push(newCard);
    writeJSON(CARDS_FILE, cards);

    res.status(201).json({ successMessage: 'Card created successfully.', card: newCard });
  } catch (err) {
    next(err);
  }
});

// PUT /cards/:id - update a card (protected)
router.put('/:id', authenticateToken, (req, res, next) => {
  try {
    const cards = readJSON(CARDS_FILE);
    const index = cards.findIndex((c) => c.cardId === req.params.id);

    if (index === -1) {
      const err = new Error(`Card with id "${req.params.id}" not found.`);
      err.status = 404;
      return next(err);
    }

    const updatedCard = { ...cards[index], ...req.body };

    // If the body changes the cardId, ensure uniqueness
    if (req.body.cardId && req.body.cardId !== req.params.id) {
      const duplicate = cards.find((c) => c.cardId === req.body.cardId);
      if (duplicate) {
        const err = new Error(`A card with cardId "${req.body.cardId}" already exists.`);
        err.status = 409;
        return next(err);
      }
    }

    cards[index] = updatedCard;
    writeJSON(CARDS_FILE, cards);

    res.json({ successMessage: 'Card updated successfully.', card: updatedCard });
  } catch (err) {
    next(err);
  }
});

// DELETE /cards/:id - delete a card (protected)
router.delete('/:id', authenticateToken, (req, res, next) => {
  try {
    const cards = readJSON(CARDS_FILE);
    const index = cards.findIndex((c) => c.cardId === req.params.id);

    if (index === -1) {
      const err = new Error(`Card with id "${req.params.id}" not found.`);
      err.status = 404;
      return next(err);
    }

    const [deleted] = cards.splice(index, 1);
    writeJSON(CARDS_FILE, cards);

    res.json({ successMessage: 'Card deleted successfully.', card: deleted });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
