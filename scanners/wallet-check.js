function checkWallet(wallet) {
  return {
    ok: Boolean(wallet && wallet.address),
    address: wallet?.address || null,
    summary: wallet?.address ? 'Wallet address detected.' : 'Wallet address missing.'
  };
}

module.exports = { checkWallet };
