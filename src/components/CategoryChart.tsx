"use client";

import { useEffect, useState } from "react";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { currencyFormatter } from "@/lib/finance";
import type { CategorySummary } from "@/types/transaction";

const COLORS = ["#3f8f6b", "#df6b4f", "#4d76a8", "#e1a72d", "#7b68a8", "#5793a5"];

type CategoryChartProps = {
  data: CategorySummary[];
};

export function CategoryChart({ data }: CategoryChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));

    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section className="rounded-md border border-[#d8dfd4] bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h3 className="font-semibold">Gastos por categoria</h3>
        <p className="text-sm text-[#6d756c]">
          Onde o dinheiro esta indo no periodo atual.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-[1fr_160px] xl:grid-cols-1 2xl:grid-cols-[1fr_170px]">
        <div className="h-64 min-w-0">
          {mounted ? (
            <ResponsiveContainer height="100%" width="100%">
              <PieChart>
                <Pie
                  cx="50%"
                  cy="50%"
                  data={data}
                  dataKey="value"
                  innerRadius={58}
                  nameKey="category"
                  outerRadius={92}
                  paddingAngle={3}
                >
                  {data.map((entry, index) => (
                    <Cell
                      fill={COLORS[index % COLORS.length]}
                      key={entry.category}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => currencyFormatter.format(Number(value))}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full rounded-md bg-[#f5f7f4]" />
          )}
        </div>

        <div className="grid content-center gap-2">
          {data.map((entry, index) => (
            <div className="flex items-center gap-2 text-sm" key={entry.category}>
              <span
                className="size-3 rounded-sm"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span className="min-w-0 flex-1 truncate text-[#4d584f]">
                {entry.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
