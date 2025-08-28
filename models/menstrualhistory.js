"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class MenstrualHistory extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      MenstrualHistory.belongsTo(models.User, { foreignKey: "user_id" });
    }
  }
  MenstrualHistory.init(
    {
      user_id: DataTypes.INTEGER,
      date: {
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW, // otomatis tanggal hari ini
      },
      time: DataTypes.TIME,
      flow_level: DataTypes.STRING,
      symptoms: DataTypes.JSON,
      mood: DataTypes.STRING,
      notes: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "MenstrualHistory",
    }
  );
  return MenstrualHistory;
};
