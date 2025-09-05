const bcrypt = require('bcryptjs');
const userRepo = require('../repository/userRepo');
const { toUserDTO } = require('./authService');

const me = async (id) => {
  const u = await userRepo.findById(id);
  if (!u) { const e = new Error('Usuario no encontrado'); e.status = 404; e.code = 'NOT_FOUND'; throw e; }
  return toUserDTO(u);
};

const updateMe = async (id, { name, email, password }) => {
  const update = {};
  if (name) update.name = name;
  if (email) update.email = email;
  if (password) update.passwordHash = await bcrypt.hash(password, 10);

  const u = await userRepo.updateById(id, update);
  if (!u) { const e = new Error('Usuario no encontrado'); e.status = 404; e.code = 'NOT_FOUND'; throw e; }
  return toUserDTO(u);
};

module.exports = { me, updateMe };
