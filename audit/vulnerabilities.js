const vulnerabilityCatalog = [
  {
    id: 'reentrancy',
    severity: 'high',
    description: 'External calls can be re-entered before state updates complete.'
  },
  {
    id: 'access-control',
    severity: 'high',
    description: 'Critical functions are not restricted to authorized roles.'
  },
  {
    id: 'integer-overflow',
    severity: 'medium',
    description: 'Arithmetic operations may exceed safe bounds.'
  }
];

module.exports = { vulnerabilityCatalog };
