'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class MenstrualTracker extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      MenstrualTracker.belongsTo(models.User, { foreignKey: 'user_id' });
    }
  }
  MenstrualTracker.init({
    user_id: DataTypes.INTEGER,
    avg_period_duration: DataTypes.INTEGER,
    avg_cycle_length: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'MenstrualTracker',
  });
  return MenstrualTracker;
};