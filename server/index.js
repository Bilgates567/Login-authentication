require('dotenv').config();
const express = require('express');
const cors = require('cors');

const connect = require('./db');
const userRoutes = require('./routes/users'); // POST /api/users (register)
const authRoutes = require('./routes/auth');  // POST /api/auth (login)
const auth = require('./middleware/auth');    // for /api/me demo

const { User } = require('./models/user');

const app = express();

// connect to DB
connect();

// middlewares
app.use(cors());
app.use(express.json());

// health
app.get('/', (_req, res) => res.send('Auth API is running ✅'));

// routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

// protected example: GET /api/me
app.get('/api/me', auth, async (req, res) => {
  const me = await User.findById(req.user.id).select('-passwordHash');
  if (!me) return res.status(404).send('User not found');
  res.send(me);
});

// start server
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Listening on port ${port}...`));
