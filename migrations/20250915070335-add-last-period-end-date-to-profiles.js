"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("Profiles", "lastPeriodEndDate", {
      type: Sequelize.DATEONLY,
      allowNull: true,
      comment: "Tanggal selesai haid terakhir (end date)",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("Profiles", "lastPeriodEndDate");
  },
};
