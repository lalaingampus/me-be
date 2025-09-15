const { MenstrualTracker, MenstrualHistory } = require("../models");

exports.setTracker = async (req, res) => {
  const { avg_period_duration, avg_cycle_length } = req.body;
  const tracker = await MenstrualTracker.create({
    user_id: req.user.id,
    avg_period_duration,
    avg_cycle_length
  });
  res.json(tracker);
};

exports.getTracker = async (req, res) => {
  try {
    const tracker = await MenstrualTracker.findOne({
      where: { user_id: req.user.id },
    });
    if (!tracker) return res.status(404).json({ message: 'Tracker not found' });
    res.json(tracker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addHistory = async (req, res) => {
  const { date, time, flow_level, symptoms, mood, notes } = req.body;
  const history = await MenstrualHistory.create({
    user_id: req.user.id,
    date,
    time,
    flow_level,
    symptoms,
    mood,
    notes
  });
  res.json(history);
};

// GET - Get all histories for the logged-in user
exports.getHistories = async (req, res) => {
  try {
    const histories = await MenstrualHistory.findAll({
      where: { user_id: req.user.id },
      order: [['date', 'DESC'], ['time', 'DESC']]
    });
    res.json(histories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET - Get a single history by ID
exports.getHistoryById = async (req, res) => {
  try {
    const history = await MenstrualHistory.findOne({
      where: {
        id: req.params.id,
        user_id: req.user.id
      }
    });
    if (!history) return res.status(404).json({ message: 'History not found' });
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
