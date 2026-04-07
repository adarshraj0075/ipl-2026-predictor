const apiService = require('./apiService');

// ─── TEAM SCORE CALCULATION ──────────────────────────────────────────────────

const getAverageVenueScore = (venueData) => {
  const venues = Object.values(venueData);
  if (venues.length === 0) return 0.5;
  return venues.reduce((acc, s) => acc + s, 0) / venues.length;
};

const calculateScore = (teamData, opponentId) => {
  const last5Arr = teamData.last5 || [];
  const wins = last5Arr.reduce((acc, w) => acc + w, 0);
  const last5Score = (wins / (last5Arr.length || 1)) * 100;

  const h2hWinRatio = teamData.h2h[opponentId] !== undefined ? teamData.h2h[opponentId] : 0.5;
  const h2hScore = h2hWinRatio * 100;

  const venueScore = getAverageVenueScore(teamData.venue) * 100;

  return (last5Score * 0.5) + (h2hScore * 0.3) + (venueScore * 0.2);
};

// ─── DYNAMIC PLAYER SELECTION ENGINE ─────────────────────────────────────────

/**
 * Calculate batting score using:
 *   score = (avgRuns * 0.5) + (recentFormAvg * 0.4) + (randomFactor * 0.1)
 */
const getBatsmanScore = (player) => {
  const recentFormArr = player.recentForm || [player.avgRuns];
  const recentFormAvg = recentFormArr.reduce((a, b) => a + b, 0) / recentFormArr.length;
  const randomFactor = Math.random() * 100; // 0–100
  return (player.avgRuns * 0.5) + (recentFormAvg * 0.4) + (randomFactor * 0.1);
};

/**
 * Calculate bowling score using:
 *   score = (totalWickets * 0.5) + (recentWicketsAvg * 5 * 0.4) + (randomFactor * 0.1)
 * (recentWicketsAvg multiplied by 5 to normalize into runs-comparable scale ~0-100)
 */
const getBowlerScore = (player) => {
  const recentWicketsArr = player.recentWickets || [player.wickets / 5];
  const recentWicketsAvg = recentWicketsArr.reduce((a, b) => a + b, 0) / recentWicketsArr.length;
  const randomFactor = Math.random() * 100;
  return (player.wickets * 0.5) + (recentWicketsAvg * 5 * 0.4) + (randomFactor * 0.1);
};

/**
 * Pick winner from scored list — if top 2 scores are within 5% of each other,
 * randomly pick one (prevents always selecting the same star player).
 */
const pickFromScored = (scoredList) => {
  scoredList.sort((a, b) => b.score - a.score);
  const top = scoredList[0];
  const second = scoredList[1];

  if (second) {
    const gap = ((top.score - second.score) / top.score) * 100;
    // If gap < 8%, flip a weighted coin — top player wins 65% of the time
    if (gap < 8) {
      return Math.random() < 0.65 ? top.player : second.player;
    }
  }
  return top.player;
};

/**
 * Selects Top Batsman dynamically based on form + randomness
 */
const getTopBatsman = (teamData) => {
  const scored = teamData.players.batsmen.map((p) => ({
    player: p.name,
    score: getBatsmanScore(p)
  }));
  return pickFromScored(scored);
};

/**
 * Selects Top Bowler dynamically based on recent wickets + randomness
 */
const getTopBowler = (teamData) => {
  const scored = teamData.players.bowlers.map((p) => ({
    player: p.name,
    score: getBowlerScore(p)
  }));
  return pickFromScored(scored);
};

/**
 * Man of the Match — must come from winning team.
 * Impact score = battingScore + bowlingScore for all-rounders,
 * or just their specialist score. Picks the player with the highest COMBINED impact.
 */
const getManOfMatch = (winnerData, topBatsman, topBowler) => {
  const allPlayers = [];

  // Score every batsman
  winnerData.players.batsmen.forEach((p) => {
    allPlayers.push({ name: p.name, impact: getBatsmanScore(p) });
  });

  // Score every bowler — if already in allPlayers (all-rounder), add impact
  winnerData.players.bowlers.forEach((p) => {
    const existing = allPlayers.find((x) => x.name === p.name);
    if (existing) {
      existing.impact += getBowlerScore(p); // all-rounder bonus
    } else {
      allPlayers.push({ name: p.name, impact: getBowlerScore(p) });
    }
  });

  // Sort by combined impact
  allPlayers.sort((a, b) => b.impact - a.impact);

  const topImpact = allPlayers[0];
  const secondImpact = allPlayers[1];

  // Same close-gap logic: if very close, 70% chance top wins
  if (secondImpact) {
    const gap = ((topImpact.impact - secondImpact.impact) / topImpact.impact) * 100;
    if (gap < 10) {
      return Math.random() < 0.70 ? topImpact.name : secondImpact.name;
    }
  }
  return topImpact.name;
};

// ─── MAIN PREDICTION ENTRY POINT ─────────────────────────────────────────────

exports.calculatePrediction = async (teamIdA, teamIdB) => {
  const dataA = await apiService.getTeamStats(teamIdA);
  const dataB = await apiService.getTeamStats(teamIdB);

  if (!dataA || !dataB) {
    throw new Error('Invalid team selected or API failure');
  }

  const totalScoreA = calculateScore(dataA, teamIdB);
  const totalScoreB = calculateScore(dataB, teamIdA);

  const total = totalScoreA + totalScoreB;
  const probA = (totalScoreA / total) * 100;
  const probB = (totalScoreB / total) * 100;

  let winner, winnerData, loserData, winProbability, reasoning;

  if (totalScoreA > totalScoreB) {
    winner = dataA.name;
    winnerData = dataA;
    loserData = dataB;
    winProbability = Math.round(probA);
    reasoning = `${dataA.name} is favored with a calculated rating of ${totalScoreA.toFixed(1)} against ${dataB.name}'s ${totalScoreB.toFixed(1)}, based on recent form, head-to-head record, and venue advantage.`;
  } else {
    winner = dataB.name;
    winnerData = dataB;
    loserData = dataA;
    winProbability = Math.round(probB);
    reasoning = `${dataB.name} is favored with a calculated rating of ${totalScoreB.toFixed(1)} against ${dataA.name}'s ${totalScoreA.toFixed(1)}, based on recent form, head-to-head record, and venue advantage.`;
  }

  // All player selections now use the dynamic engine
  const topBatsman = getTopBatsman(winnerData);
  const topBowler = getTopBowler(winnerData);
  const manOfMatch = getManOfMatch(winnerData, topBatsman, topBowler);

  return {
    winner,
    winProbability: `${winProbability}%`,
    topBatsman,
    topBowler,
    manOfMatch,
    reasoning
  };
};
