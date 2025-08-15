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
