# Card Collection API Server

A REST API built with Express.js for managing a trading card collection. Supports full CRUD operations on cards, JWT-based authentication, and meta endpoints for exploring card sets, types, and rarities.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create a `.env` file** in the project root:
   ```
   JWT_SECRET=your_secret_key_here
   PORT=3000
   ```

3. **Start the server**
   ```bash
   node app.js
   ```

The server runs at `http://localhost:3000` by default.

## Authentication

Protected routes require a Bearer token in the `Authorization` header.

### Get a Token

```
POST /getToken
```

**Body:**
```json
{
  "username": "your_username",
  "password": "your_password"
}
```

**Response:**
```json
{
  "token": "<jwt_token>"
}
```

Tokens expire after **1 hour**. Pass the token in subsequent requests:
```
Authorization: Bearer <token>
```

## Endpoints

### Cards

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/cards` | No | Get all cards (supports query filters) |
| GET | `/cards/count` | No | Get total card count |
| GET | `/cards/random` | No | Get a random card |
| GET | `/cards/:id` | No | Get a card by ID |
| POST | `/cards/create` | Yes | Create a new card |
| PUT | `/cards/:id` | Yes | Update a card |
| DELETE | `/cards/:id` | Yes | Delete a card |

**Filtering example:** `/cards?set=Base&rarity=Rare`

### Meta

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/sets` | List all unique sets |
| GET | `/types` | List all unique card types |
| GET | `/rarities` | List all unique rarities |

## Card Object

Required fields when creating a card: `cardId`, `name`. All other fields are optional.

```json
{
  "cardId": "base-001",
  "name": "Charizard",
  "set": "Base Set",
  "type": "Fire",
  "rarity": "Holo Rare"
}
```

## Data Storage

Cards and users are stored as JSON files in the `data/` directory (`cards.json`, `users.json`). User passwords are hashed with bcrypt.

### AI made this REAMDE.md
