const authService = require('../services/authService');
const prisma = require('../prismaClient');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const parseDuration = require('../utils/parseDuration');
const { jwtExpiresIn } = require('../config/env');

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
};

const signup = asyncHandler(async (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password || !name) throw new ApiError(400, 'email, password, and name are required');

  const { user, token } = await authService.signup({ email, password, name });
  res.cookie('token', token, { ...cookieOptions, maxAge: parseDuration(jwtExpiresIn) });
  res.status(201).json({ user: authService.toPublicUser(user) });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw new ApiError(400, 'email and password are required');

  const { user, token } = await authService.login({ email, password });
  res.cookie('token', token, { ...cookieOptions, maxAge: parseDuration(jwtExpiresIn) });
  res.json({ user: authService.toPublicUser(user) });
});

const logout = asyncHandler(async (req, res) => {
  res.clearCookie('token', cookieOptions);
  res.status(204).send();
});

const me = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user) throw new ApiError(404, 'User not found');
  res.json({ user: authService.toPublicUser(user) });
});

module.exports = { signup, login, logout, me };
