const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepo = require('../repository/userRepo');

const toUserDTO = (u) => ({ id: u._id.toString(), name: u.name, email: u.email, role: u.role });

const signToken = (user) => {
  const payload = { id: user._id.toString(), role: user.role };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const register = async ({ name, email, password, role }) => {
  const exists = await userRepo.findByEmail(email);
  if (exists) {
    const err = new Error('Email ya registrado');
    err.status = 409; err.code = 'EMAIL_TAKEN';
    throw err;
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await userRepo.create({ name, email, passwordHash, role: role || 'patient' });
  const token = signToken(user);
  return { user: toUserDTO(user), token };
};

const login = async ({ email, password }) => {
  const user = await userRepo.findByEmail(email);
  if (!user) {
    const err = new Error('Credenciales inválidas'); err.status = 401; err.code = 'INVALID_CREDENTIALS';
    throw err;
  }
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    const err = new Error('Credenciales inválidas'); err.status = 401; err.code = 'INVALID_CREDENTIALS';
    throw err;
  }
  const token = signToken(user);
  return { user: toUserDTO(user), token };
};

module.exports = { register, login, toUserDTO };
