const predictionService = require('../services/predictionService');

exports.predictMatch = async (req, res) => {
  const { teamA, teamB } = req.body;

  if (!teamA || !teamB) {
    return res.status(400).json({ error: 'Please provide both teamA and teamB' });
  }

  if (teamA === teamB) {
    return res.status(400).json({ error: 'teamA and teamB cannot be the same' });
  }

  try {
    const result = await predictionService.calculatePrediction(teamA, teamB);
    res.json(result);
  } catch (error) {
    console.error('Prediction Error:', error);
    res.status(500).json({ error: 'Internal server error while processing prediction' });
  }
};
