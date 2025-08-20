const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, deleteProfile } = require('../controllers/profileController');
const auth = require('../middleware/auth');

/**
 * @swagger
 * tags:
 *   name: Profiles
 *   description: API untuk data profil user
 */

/**
 * @swagger
 * /profile/{userId}:
 *   get:
 *     summary: Ambil data profil berdasarkan userId
 *     tags: [Profiles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID pengguna yang ingin diambil datanya
 *     responses:
 *       200:
 *         description: Data profil pengguna
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 user_id:
 *                   type: integer
 *                 tanggalLahir:
 *                   type: string
 *                   format: date
 *       401:
 *         description: Tidak terautentikasi, token diperlukan atau tidak valid
 *       404:
 *         description: Profile not found
 */
router.get('/:userId', auth, getProfile);

/**
 * @swagger
 * /profile/{userId}:
 *   patch:
 *     summary: Perbarui data profil berdasarkan userId
 *     tags: [Profiles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID pengguna yang ingin diperbarui datanya
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               pin:
 *                 type: string
 *                 minLength: 6
 *                 maxLength: 6
 *                 pattern: '^[0-9]{6}$'
 *               tanggalLahir:
 *                 type: string
 *                 format: date
 *               password:
 *                 type: string
 *                 minLength: 6
 *                 description: "Password baru yang ingin diatur, minimal 6 karakter."
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *       401:
 *         description: Tidak terautentikasi, token diperlukan atau tidak valid
 *       404:
 *         description: Profile not found
 */
router.patch('/:userId', auth, updateProfile);


/**
 * @swagger
 * /profile/{userId}:
 *   delete:
 *     summary: Hapus profil (soft delete) berdasarkan userId
 *     tags: [Profiles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID pengguna yang ingin dihapus datanya
 *     responses:
 *       200:
 *         description: Profile deleted successfully (soft delete)
 *       401:
 *         description: Tidak terautentikasi, token diperlukan atau tidak valid
 *       403:
 *         description: Tidak diizinkan untuk menghapus profil ini
 *       404:
 *         description: Profile not found
 */
router.delete('/:userId', auth, deleteProfile);

module.exports = router;