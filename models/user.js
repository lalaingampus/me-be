"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasOne(models.Profile, { foreignKey: "user_id", as: "profile" });
      User.hasOne(models.MenstrualTracker, { foreignKey: "user_id" });
      User.hasMany(models.MenstrualHistory, { foreignKey: "user_id" });
    }
  }
  User.init(
    {
      name: DataTypes.STRING,
      email: DataTypes.STRING,
      password_hash: DataTypes.STRING,
      google_id: DataTypes.STRING,
      is_verified: DataTypes.BOOLEAN,
      verification_token: DataTypes.STRING,
      pin: DataTypes.INTEGER,
      // migrations / model User
      otp_code: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      otp_sent_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      otp_expires: {
        type: DataTypes.DATE,
        allowNull: true,
      },

      is_deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false, // Nilai default adalah false
      },
      deleted_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "Users",
          key: "id",
        },
        onDelete: "SET NULL",
      },
    },
    {
      sequelize,
      modelName: "User",
    }
  );
  return User;
};
