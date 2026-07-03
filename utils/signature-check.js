function verifySignature(signature, message) {
  return Boolean(signature && message && typeof signature === 'string' && typeof message === 'string');
}

module.exports = { verifySignature };
