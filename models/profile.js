"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Profile extends Model {
    static associate(models) {
      // Relasi dengan User
      Profile.belongsTo(models.User, { foreignKey: "user_id" });
    }
  }

  Profile.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        references: {
          model: "Users",
          key: "id",
        },
        allowNull: false,
      },
      tanggalLahir: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      keluhan: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      notifHaid: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      notifOvulation: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      intervalReminder: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: "Interval pengingat dalam menit (contoh: 10, 15, 20)",
      },
      lastPeriodDate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        comment: "Tanggal pertama haid terakhir user",
      },
      lastPeriodEndDate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        comment: "Tanggal selesai haid terakhir (end date)",
      },
    },
    {
      sequelize,
      modelName: "Profile",
      timestamps: true,
    }
  );

  return Profile;
};
