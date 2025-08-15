const express = require('express');
const router = express.Router();
const { User } = require('../models');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: API untuk data user
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Ambil semua data user
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: List user
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   name:
 *                     type: string
 *                   email:
 *                     type: string
 *                   createdAt:
 *                     type: string
 */
router.get('/', async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'name', 'email', 'createdAt']
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
