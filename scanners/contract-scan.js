function scanContract(contract) {
  const issues = [];

  if (!contract || typeof contract !== 'object') {
    return { ok: false, issues: ['Invalid contract input'] };
  }

  if (!contract.code) {
    issues.push('Missing contract bytecode');
  }

  if (contract.unsafePatterns) {
    issues.push(...contract.unsafePatterns);
  }

  return {
    ok: issues.length === 0,
    issues,
    summary: issues.length === 0 ? 'No obvious issues detected.' : 'Potential issues found.'
  };
}

module.exports = { scanContract };
