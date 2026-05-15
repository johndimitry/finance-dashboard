export type TransactionType = "income" | "expense";

export type Transaction = {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
};

export type MonthlySummary = {
  month: string;
  income: number;
  expense: number;
};

export type CategorySummary = {
  category: string;
  value: number;
};
