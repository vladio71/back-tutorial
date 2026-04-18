import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Access token missing or malformed' });
  }

  const token = authHeader.split(' ')[1];

  const decoded = jwt.decode(token);
  if (!decoded?.userId) {
    return res.status(401).json({ message: 'Invalid access token' });
  }

  const user = await User.findById(decoded.userId).select('accessSecret');
  if (!user) {
    return res.status(401).json({ message: 'User not found' });
  }

  try {
    jwt.verify(token, user.accessSecret);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Access token expired' });
    }
    return res.status(401).json({ message: 'Invalid access token' });
  }
};

export default authenticate;
