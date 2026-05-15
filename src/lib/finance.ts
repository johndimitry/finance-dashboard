import type {
  CategorySummary,
  MonthlySummary,
  Transaction,
} from "@/types/transaction";

export const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const monthFormatter = new Intl.DateTimeFormat("pt-BR", {
  month: "short",
});

export function getTotals(transactions: Transaction[]) {
  const income = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const expense = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  return {
    income,
    expense,
    balance: income - expense,
  };
}

export function getMonthlySummary(transactions: Transaction[]): MonthlySummary[] {
  const summaries = new Map<string, MonthlySummary>();

  transactions.forEach((transaction) => {
    const date = new Date(`${transaction.date}T00:00:00`);
    const month = monthFormatter.format(date).replace(".", "");
    const current = summaries.get(month) ?? { month, income: 0, expense: 0 };

    if (transaction.type === "income") {
      current.income += transaction.amount;
    } else {
      current.expense += transaction.amount;
    }

    summaries.set(month, current);
  });

  return Array.from(summaries.values());
}

export function getCategorySummary(
  transactions: Transaction[],
): CategorySummary[] {
  const summaries = new Map<string, number>();

  transactions
    .filter((transaction) => transaction.type === "expense")
    .forEach((transaction) => {
      summaries.set(
        transaction.category,
        (summaries.get(transaction.category) ?? 0) + transaction.amount,
      );
    });

  return Array.from(summaries.entries()).map(([category, value]) => ({
    category,
    value,
  }));
}
