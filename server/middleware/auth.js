
  const jwt = require('jsonwebtoken');  //create verfiy decode jwttoken
  

  module.exports = (req, res, next) => {
    //next → Function to move control to the next middleware/route handler
    const header = req.headers.authorization || ''; // "Bearer <token>"
    //check if user privied toke or not
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
     // if not provied token 
    if (!token) return res.status(401).send('No token provided');

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret_change_me');
      //Attaches the decoded payload (user info) to the req object.

      //Now other middlewares/routes can access it as req.user.
      req.user = decoded; // { id, email, name }

      next();//Calls next(), meaning this request is authenticated.
    } catch (err) {
      return res.status(401).send('Invalid or expired token');
    }
  };
