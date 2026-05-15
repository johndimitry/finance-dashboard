"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { currencyFormatter } from "@/lib/finance";
import type { MonthlySummary } from "@/types/transaction";

type ExpenseChartProps = {
  data: MonthlySummary[];
};

export function ExpenseChart({ data }: ExpenseChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));

    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section className="rounded-md border border-[#d8dfd4] bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h3 className="font-semibold">Evolucao mensal</h3>
        <p className="text-sm text-[#6d756c]">
          Comparativo entre receitas e despesas por mes.
        </p>
      </div>
      <div className="h-80">
        {mounted ? (
          <ResponsiveContainer height="100%" width="100%">
            <BarChart data={data}>
              <CartesianGrid stroke="#edf1ea" vertical={false} />
              <XAxis dataKey="month" stroke="#6d756c" />
              <YAxis
                stroke="#6d756c"
                tickFormatter={(value) => `R$ ${Number(value) / 1000}k`}
              />
              <Tooltip
                formatter={(value) => currencyFormatter.format(Number(value))}
                labelClassName="text-[#17211c]"
              />
              <Legend />
              <Bar dataKey="income" fill="#3f8f6b" name="Receitas" radius={4} />
              <Bar dataKey="expense" fill="#df6b4f" name="Despesas" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full rounded-md bg-[#f5f7f4]" />
        )}
      </div>
    </section>
  );
}
