import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { currencyFormatter } from "@/lib/finance";
import type { Transaction } from "@/types/transaction";

type TransactionsTableProps = {
  transactions: Transaction[];
};

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "2-digit",
});

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  return (
    <div className="max-h-[430px] overflow-auto">
      <table className="w-full min-w-[560px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-[#e3e8df] text-left text-[#6d756c]">
            <th className="py-3 font-medium">Descricao</th>
            <th className="py-3 font-medium">Categoria</th>
            <th className="py-3 font-medium">Data</th>
            <th className="py-3 text-right font-medium">Valor</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => {
            const isIncome = transaction.type === "income";

            return (
              <tr
                className="border-b border-[#edf1ea] last:border-b-0"
                key={transaction.id}
              >
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`grid size-8 place-items-center rounded-md ${
                        isIncome
                          ? "bg-[#e7f4ee] text-[#2f7d59]"
                          : "bg-[#ffe7df] text-[#bf4d2f]"
                      }`}
                    >
                      {isIncome ? (
                        <ArrowUpRight size={17} />
                      ) : (
                        <ArrowDownRight size={17} />
                      )}
                    </div>
                    <span className="font-medium">{transaction.description}</span>
                  </div>
                </td>
                <td className="py-3 text-[#4d584f]">{transaction.category}</td>
                <td className="py-3 text-[#4d584f]">
                  {dateFormatter.format(new Date(`${transaction.date}T00:00:00`))}
                </td>
                <td
                  className={`py-3 text-right font-semibold ${
                    isIncome ? "text-[#2f7d59]" : "text-[#bf4d2f]"
                  }`}
                >
                  {isIncome ? "+" : "-"}
                  {currencyFormatter.format(transaction.amount)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
