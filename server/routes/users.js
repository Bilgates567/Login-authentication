
const router = require('express').Router();
const bcrypt = require('bcryptjs');
const { User, registerSchema } = require('../models/user');

// POST /api/users   -> register
router.post('/', async (req, res) => {
  // 1) Validate input
  const { error, value } = registerSchema.validate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  // 2) Check if email already exists
  const exists = await User.findOne({ email: value.email.toLowerCase() });
  if (exists) return res.status(409).send('User with this email already exists');

  // 3) Hash the password
  const saltRounds = Number(process.env.SALT_ROUNDS) || 10;
  const passwordHash = await bcrypt.hash(value.password, saltRounds);

  // 4) Create user
  const user = await User.create({
    firstName: value.firstName, 
    lastName:  value.lastName,
    email:     value.email.toLowerCase(),
    passwordHash,
  });

  // 5) Return basic user info (no password)
  res.status(201).send({
    id: user._id,
    firstName: user.firstName,
    lastName:  user.lastName,
    email:     user.email,
  });
});

module.exports = router;
