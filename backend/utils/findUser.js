const User = require("../models/User");

exports.findUserByRole = async (role) => {
    return User.findOne({ role });
};
