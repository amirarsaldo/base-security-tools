const { scanContract } = require('../scanners/contract-scan');
const { checkWallet } = require('../scanners/wallet-check');
const { simulateTransaction } = require('../scanners/tx-simulation');

const contract = {
  code: '0x1234',
  unsafePatterns: ['delegatecall usage']
};

const wallet = { address: '0x1234567890abcdef1234567890abcdef12345678' };
const tx = { value: 2000 };

console.log('Contract scan:', scanContract(contract));
console.log('Wallet check:', checkWallet(wallet));
console.log('Transaction simulation:', simulateTransaction(tx));
