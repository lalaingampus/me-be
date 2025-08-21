"use strict";

const { sequelize } = require("../models");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Profiles", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      user_id: {
        type: Sequelize.INTEGER,
        references: {
          model: "Users",
          key: "id",
        },
        allowNull: false,
      },
      tanggalLahir: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      keluhan: {
        allowNull: true,
        type: Sequelize.TEXT,
      },
      notifHaid: {
        type: Sequelize.BOOLEAN,
        allowNull: true
      },
      notifOvulation: {
        type: Sequelize.BOOLEAN,
        allowNull: true
      },
      intervalReminder: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: "Interval pengingat dalam menit (contoh: 10, 15, 20)",
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn("NOW"),
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn("NOW"),
      },
    });
    await queryInterface.addIndex("Profiles", ["user_id"]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Profiles");
  },
};
