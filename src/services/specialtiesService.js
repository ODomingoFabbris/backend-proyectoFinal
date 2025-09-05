const specialtyRepo = require('../repository/specialtyRepo');

const list = () => specialtyRepo.list();

module.exports = { list };
