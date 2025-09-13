const { User } = require("../sequelize/models");

exports.findByEmail = async (email) => await User.findOne({ where: { email } });
exports.create = async (data) => await User.create(data);