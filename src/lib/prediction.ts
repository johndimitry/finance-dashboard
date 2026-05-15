export function predictNextMonthExpense(expenses: number[]): number {
  if (expenses.length === 0) return 0;

  const recentExpenses = expenses.slice(-4);
  const total = recentExpenses.reduce((sum, expense) => sum + expense, 0);

  return Math.round(total / recentExpenses.length);
}
