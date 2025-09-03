  
  const router = require('express').Router();
  const bcrypt = require('bcryptjs');
  const jwt = require('jsonwebtoken');
  const { User, loginSchema } = require('../models/user');
  const { OAuth2Client } = require('google-auth-library');
  const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

  // POST /api/auth   -> login
  router.post('/', async (req, res) => {
    // 1) Validate input
    const { error, value } = loginSchema.validate(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    // 2) Find user by email
    const user = await User.findOne({ email: value.email.toLowerCase() });
    if (!user) return res.status(401).send('Invalid email or password');

    // 3) Check password
    const ok = await bcrypt.compare(value.password, user.passwordHash);
    if (!ok) return res.status(401).send('Invalid email or password');

    // 4) Sign JWT
    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.firstName },
      process.env.JWT_SECRET || 'dev_secret_change_me',
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );

    // 5) Return token + basic user
    res.send({
      message: 'Logged in successfully',
      token, // Use this in Authorization: Bearer <token>
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName:  user.lastName,
        email:     user.email
      }
    });
  });

router.post('/google', async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) return res.status(400).send('Google token required');

    // Verify token
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const email = payload.email.toLowerCase();

    // Check if user exists
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({
        firstName: payload.given_name || '',
        lastName:  payload.family_name || '',
        email,
        passwordHash: '', // not needed for Google users
      });
      await user.save();
    }

    // Sign JWT
    const appToken = jwt.sign(
      { id: user._id, email: user.email, name: user.firstName },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.send({
      message: 'Logged in with Google successfully',
      token: appToken,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName:  user.lastName,
        email:     user.email,
      },
    });
  } catch (err) {
    console.error('Google auth error:', err);
    res.status(401).send('Google authentication failed');
  }
});


  module.exports = router;
