const professionalRepo = require('../repository/professionalRepo');

const list = (params) => professionalRepo.list(params);
const get = (id) => professionalRepo.getById(id);
const getMine = (userId) => professionalRepo.getByUserId(userId);
const availability = (id) => professionalRepo.availability(id);

module.exports = { list, get, getMine, availability };
