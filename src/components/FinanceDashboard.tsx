"use client";

import {
  CalendarDays,
  Download,
  Landmark,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  WalletCards,
} from "lucide-react";
import { useMemo, useState } from "react";
import { CategoryChart } from "@/components/CategoryChart";
import { ExpenseChart } from "@/components/ExpenseChart";
import { SummaryCards } from "@/components/SummaryCards";
import { TransactionForm } from "@/components/TransactionForm";
import { TransactionsTable } from "@/components/TransactionsTable";
import { mockTransactions } from "@/data/mock-transactions";
import { categorizeTransaction } from "@/lib/categorizer";
import {
  currencyFormatter,
  getCategorySummary,
  getMonthlySummary,
  getTotals,
} from "@/lib/finance";
import { predictNextMonthExpense } from "@/lib/prediction";
import type { Transaction, TransactionType } from "@/types/transaction";

export function FinanceDashboard() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(mockTransactions);
  const [query, setQuery] = useState("");

  const monthlySummary = useMemo(
    () => getMonthlySummary(transactions),
    [transactions],
  );
  const categorySummary = useMemo(
    () => getCategorySummary(transactions),
    [transactions],
  );
  const totals = useMemo(() => getTotals(transactions), [transactions]);
  const predictedExpense = useMemo(
    () =>
      predictNextMonthExpense(
        monthlySummary.map((summary) => summary.expense),
      ),
    [monthlySummary],
  );

  const filteredTransactions = transactions.filter((transaction) =>
    `${transaction.description} ${transaction.category}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  function handleCreateTransaction(data: {
    description: string;
    amount: number;
    type: TransactionType;
    date: string;
  }) {
    const category =
      data.type === "income"
        ? "Receita"
        : categorizeTransaction(data.description);

    const transaction: Transaction = {
      id: crypto.randomUUID(),
      ...data,
      category,
    };

    setTransactions((current) => [transaction, ...current]);
  }

  return (
    <main className="min-h-screen bg-[#f5f7f4] text-[#17211c]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[264px_1fr]">
        <aside className="border-b border-[#d8dfd4] bg-[#17211c] px-5 py-5 text-white lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-md bg-[#f7c948] text-[#17211c]">
              <WalletCards size={22} />
            </div>
            <div>
              <p className="text-sm text-white/60">Portfolio app</p>
              <h1 className="text-lg font-semibold">Financas Pro</h1>
            </div>
          </div>

          <nav className="mt-8 grid gap-2 text-sm">
            {[
              ["Dashboard", Landmark],
              ["Transacoes", CalendarDays],
              ["Insights", Sparkles],
              ["Seguranca", ShieldCheck],
            ].map(([label, Icon]) => (
              <button
                className="flex h-11 items-center gap-3 rounded-md px-3 text-left text-white/75 transition hover:bg-white/10 hover:text-white"
                key={label as string}
                type="button"
                title={label as string}
              >
                <Icon size={18} />
                <span>{label as string}</span>
              </button>
            ))}
          </nav>
        </aside>

        <section className="px-4 py-5 sm:px-6 lg:px-8">
          <header className="flex flex-col gap-4 border-b border-[#d8dfd4] pb-5 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-sm font-medium text-[#3f6f64]">
                Dashboard financeiro
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-normal text-[#17211c]">
                Controle, analise e preveja seus gastos
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="relative block">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6d756c]"
                  size={18}
                />
                <input
                  className="h-11 w-full rounded-md border border-[#cbd5c5] bg-white pl-10 pr-3 text-sm outline-none transition focus:border-[#3f6f64] sm:w-72"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Buscar transacao"
                  value={query}
                />
              </label>
              <button
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#17211c] px-4 text-sm font-semibold text-white transition hover:bg-[#26352d]"
                type="button"
                title="Exportar relatorio"
              >
                <Download size={18} />
                Exportar
              </button>
            </div>
          </header>

          <div className="mt-6">
            <SummaryCards
              balance={totals.balance}
              expense={totals.expense}
              income={totals.income}
              prediction={predictedExpense}
            />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
            <ExpenseChart data={monthlySummary} />
            <CategoryChart data={categorySummary} />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <section className="rounded-md border border-[#d8dfd4] bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-md bg-[#e7f4ee] text-[#3f6f64]">
                  <Plus size={19} />
                </div>
                <div>
                  <h3 className="font-semibold">Nova transacao</h3>
                  <p className="text-sm text-[#6d756c]">
                    A categoria e sugerida automaticamente.
                  </p>
                </div>
              </div>
              <TransactionForm onCreate={handleCreateTransaction} />
            </section>

            <section className="rounded-md border border-[#d8dfd4] bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold">Transacoes recentes</h3>
                  <p className="text-sm text-[#6d756c]">
                    {filteredTransactions.length} itens encontrados
                  </p>
                </div>
                <p className="rounded-md bg-[#fff4d7] px-3 py-2 text-sm font-semibold text-[#7a5300]">
                  {currencyFormatter.format(totals.expense)} gastos
                </p>
              </div>
              <TransactionsTable transactions={filteredTransactions} />
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
