function calculateRiskScore(score) {
  if (typeof score !== 'number') {
    return 'unknown';
  }

  if (score >= 80) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
}

module.exports = { calculateRiskScore };
