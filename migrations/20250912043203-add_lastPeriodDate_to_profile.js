"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("Profiles", "lastPeriodDate", {
      type: Sequelize.DATEONLY,
      allowNull: true,
      comment: "Tanggal terakhir haid user",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("Profiles", "lastPeriodDate");
  },
};
