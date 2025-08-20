'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Profile extends Model {
    static associate(models) {
      // Relasi dengan User
      Profile.belongsTo(models.User, { foreignKey: 'user_id' });
    }
  }

  Profile.init({
    user_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Users',
        key: 'id',
      },
      allowNull: false,
    },
    tanggalLahir: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
  }, {
    sequelize,
    modelName: 'Profile',
    timestamps: true,
  });

  return Profile;
};
