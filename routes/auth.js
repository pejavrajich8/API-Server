const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { readJSON } = require('../utils/fileHelpers');

// POST /getToken
router.post('/getToken', (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      const err = new Error('Username and password are required.');
      err.status = 400;
      return next(err);
    }

    const users = readJSON('./data/users.json');
    const user = users.find((u) => u.username === username);

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ errorMessage: 'Invalid username or password.' });
    }

    const token = jwt.sign({ username: user.username }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    res.json({ token });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
