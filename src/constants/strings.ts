/**
 * All user-facing strings.
 * Centralising them makes localisation / copy-changes easy.
 */
const Strings = {
  app: {
    name: 'Task Counter Pro',
  },

  home: {
    screenTitle: 'Task Counter Dashboard',
    cardLabel: 'CURRENT COUNT',
    hintZero: 'Tap + to start counting',
    hintActive: (count: number) =>
      count === 1 ? '1 task added' : `${count} tasks added`,
  },

  buttons: {
    increment: '+',
    decrement: '−',
    reset: 'Reset',
  },
} as const;

export default Strings;
