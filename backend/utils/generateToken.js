// utils/generateToken.js - JWT token generation utility
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (userId) => {
  const payload = {
    user_id: userId,
  };

  const secret = process.env.JWT_SECRET || 'your_jwt_secret_key';
  const options = {
    expiresIn: '24h', // Token expires in 24 hours
  };

  return jwt.sign(payload, secret, options);
};

module.exports = generateToken;
