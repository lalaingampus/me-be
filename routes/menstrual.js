const express = require("express");
const router = express.Router();
const menstrualController = require("../controllers/menstrualController");
const auth = require("../middleware/auth");

router.post("/tracker", auth, menstrualController.setTracker);
router.post("/history", auth, menstrualController.addHistory);

module.exports = router;
