import * as authService from '../services/authService.js';

export const register = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Invalid data types' });
  }

  try {
    const data = await authService.register({ email, password });
    res.status(201).json(data);
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ message: error.message || 'Something went wrong' });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    const data = await authService.login({ email, password });
    res.status(200).json(data);
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ message: error.message || 'Something went wrong' });
  }
};

export const refresh = async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(400).json({ message: 'Refresh token is required' });
  }

  try {
    const data = await authService.refresh(refreshToken);
    res.status(200).json(data);
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ message: error.message || 'Something went wrong' });
  }
};

export const logout = async (req, res) => {
  try {
    await authService.logout(req.userId);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};
