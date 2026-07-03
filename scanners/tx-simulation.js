function simulateTransaction(tx) {
  const risk = tx?.value && tx.value > 1000 ? 'high' : 'medium';

  return {
    ok: true,
    risk,
    summary: `Simulation completed with ${risk} risk.`
  };
}

module.exports = { simulateTransaction };
