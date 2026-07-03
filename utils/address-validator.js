function isValidAddress(address) {
  return typeof address === 'string' && address.startsWith('0x') && address.length === 42;
}

module.exports = { isValidAddress };
