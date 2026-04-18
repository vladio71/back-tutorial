import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generateSecrets = () => ({
  accessSecret: crypto.randomBytes(64).toString('hex'),
  refreshSecret: crypto.randomBytes(64).toString('hex'),
});

const generateTokens = (userId, accessSecret, refreshSecret) => {
  const accessToken = jwt.sign({ userId }, accessSecret, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ userId }, refreshSecret, { expiresIn: '7d' });
  return { accessToken, refreshToken };
};

export const register = async ({ email, password }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    const err = new Error('Email already in use');
    err.status = 409;
    throw err;
  }

  const { accessSecret, refreshSecret } = generateSecrets();
  const user = await User.create({ email, password, accessSecret, refreshSecret });

  const { accessToken, refreshToken } = generateTokens(user._id, accessSecret, refreshSecret);
  user.refreshToken = refreshToken;
  await user.save();

  return { accessToken, refreshToken };
};

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  const valid = await user.comparePassword(password);
  if (!valid) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  const { accessToken, refreshToken } = generateTokens(user._id, user.accessSecret, user.refreshSecret);
  user.refreshToken = refreshToken;
  await user.save();

  return { accessToken, refreshToken };
};

export const refresh = async (token) => {
  if (!token) {
    const err = new Error('Refresh token missing');
    err.status = 401;
    throw err;
  }

  // decode without verifying to get userId first
  const decoded = jwt.decode(token);
  if (!decoded?.userId) {
    const err = new Error('Invalid refresh token');
    err.status = 403;
    throw err;
  }

  const user = await User.findById(decoded.userId);
  if (!user || user.refreshToken !== token) {
    const err = new Error('Refresh token reuse detected');
    err.status = 403;
    throw err;
  }

  try {
    jwt.verify(token, user.refreshSecret);
  } catch {
    const err = new Error('Invalid or expired refresh token');
    err.status = 403;
    throw err;
  }

  const { accessToken, refreshToken } = generateTokens(user._id, user.accessSecret, user.refreshSecret);
  user.refreshToken = refreshToken;
  await user.save();

  return { accessToken, refreshToken };
};

export const logout = async (userId) => {
  await User.findByIdAndUpdate(userId, { refreshToken: null });
};
