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
 *               - flow_level
 *               - time
 *             properties:
 *               flow_level:
 *                 type: string
 *                 enum: [banyak, sedikit, tidak ada]
 *               time:
 *                 type: string
 *                 example: "08:30"
 *               symptoms:
 *                 type: array
 *                 items:
 *                   type: string
 *               mood:
 *                 type: string
 *                 enum: [baik, sedang, buruk]
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: History berhasil ditambahkan
 *       401:
 *         description: Token tidak valid
 */
router.post("/history", auth, menstrualController.addHistory);

/**
 * @swagger
 * /menstrual/history:
 *   get:
 *     summary: Ambil semua catatan haid pengguna
 *     tags: [Menstrual]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daftar history berhasil diambil
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   date:
 *                     type: string
 *                   time:
 *                     type: string
 *                   flow_level:
 *                     type: string
 *                   symptoms:
 *                     type: array
 *                     items:
 *                       type: string
 *                   mood:
 *                     type: string
 *                   notes:
 *                     type: string
 *       401:
 *         description: Token tidak valid
 */
router.get("/history", auth, menstrualController.getHistories);

/**
 * @swagger
 * /menstrual/history/{id}:
 *   get:
 *     summary: Ambil catatan haid berdasarkan ID
 *     tags: [Menstrual]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID history haid
 *     responses:
 *       200:
 *         description: Detail history berhasil diambil
 *       404:
 *         description: History tidak ditemukan
 *       401:
 *         description: Token tidak valid
 */
router.get("/history/:id", auth, menstrualController.getHistoryById);


module.exports = router;
