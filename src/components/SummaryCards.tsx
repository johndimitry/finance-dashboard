import { ArrowDownRight, ArrowUpRight, LineChart, PiggyBank } from "lucide-react";
import { currencyFormatter } from "@/lib/finance";

type SummaryCardsProps = {
  income: number;
  expense: number;
  balance: number;
  prediction: number;
};

export function SummaryCards({
  income,
  expense,
  balance,
  prediction,
}: SummaryCardsProps) {
  const cards = [
    {
      label: "Receitas",
      value: income,
      icon: ArrowUpRight,
      color: "bg-[#e7f4ee] text-[#2f7d59]",
    },
    {
      label: "Despesas",
      value: expense,
      icon: ArrowDownRight,
      color: "bg-[#ffe7df] text-[#bf4d2f]",
    },
    {
      label: "Saldo",
      value: balance,
      icon: PiggyBank,
      color: "bg-[#e6eef8] text-[#315f9f]",
    },
    {
      label: "Previsao",
      value: prediction,
      icon: LineChart,
      color: "bg-[#fff4d7] text-[#8a6100]",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
      {cards.map((card) => (
        <article
          className="rounded-md border border-[#d8dfd4] bg-white p-5 shadow-sm"
          key={card.label}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-[#6d756c]">{card.label}</p>
            <div className={`grid size-9 place-items-center rounded-md ${card.color}`}>
              <card.icon size={19} />
            </div>
          </div>
          <p className="mt-4 text-2xl font-semibold tracking-normal">
            {currencyFormatter.format(card.value)}
          </p>
        </article>
      ))}
    </div>
  );
}
