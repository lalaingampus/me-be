'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      User.hasOne(models.MenstrualTracker, { foreignKey: 'user_id' });
      User.hasMany(models.MenstrualHistory, { foreignKey: 'user_id' });
    }
  }
  User.init({
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password_hash: DataTypes.STRING,
    google_id: DataTypes.STRING,
    is_verified: DataTypes.BOOLEAN,
    verification_token: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};