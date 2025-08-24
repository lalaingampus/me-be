const express = require("express");
const router = express.Router();
const menstrualController = require("../controllers/menstrualController");
const auth = require("../middleware/auth");

/**
 * @swagger
 * tags:
 *   name: Haid
 *   description: API untuk tracker dan history haid
 */

/**
 * @swagger
 * /menstrual/tracker:
 *   post:
 *     summary: Set durasi dan siklus haid
 *     tags: [Menstrual]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - avg_period_duration
 *               - avg_cycle_length
 *             properties:
 *               avg_period_duration:
 *                 type: integer
 *                 example: 5
 *               avg_cycle_length:
 *                 type: integer
 *                 example: 28
 *     responses:
 *       200:
 *         description: Tracker berhasil disimpan
 *       401:
 *         description: Token tidak valid
 */
router.post("/tracker", auth, menstrualController.setTracker);

/**
 * @swagger
 * /menstrual/history:
 *   post:
 *     summary: Tambah catatan keluar darah harian
 *     tags: [Menstrual]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - keluar_darah
 *               - waktu
 *             properties:
 *               keluar_darah:
 *                 type: string
 *                 enum: [banyak, sedikit, tidak ada]
 *               waktu:
 *                 type: string
 *                 example: "08:30"
 *               gejala:
 *                 type: array
 *                 items:
 *                   type: string
 *               mood:
 *                 type: string
 *                 enum: [baik, sedang, buruk]
 *               note:
 *                 type: string
 *     responses:
 *       201:
 *         description: History berhasil ditambahkan
 *       401:
 *         description: Token tidak valid
 */
router.post("/history", auth, menstrualController.addHistory);

module.exports = router;
