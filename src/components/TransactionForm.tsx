"use client";

import { PlusCircle } from "lucide-react";
import { FormEvent, useState } from "react";
import type { TransactionType } from "@/types/transaction";

type TransactionFormProps = {
  onCreate: (data: {
    description: string;
    amount: number;
    type: TransactionType;
    date: string;
  }) => void;
};

export function TransactionForm({ onCreate }: TransactionFormProps) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>("expense");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedAmount = Number(amount.replace(",", "."));
    if (!description.trim() || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      return;
    }

    onCreate({
      description: description.trim(),
      amount: parsedAmount,
      type,
      date,
    });

    setDescription("");
    setAmount("");
    setType("expense");
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <label className="grid gap-2 text-sm font-medium">
        Descricao
        <input
          className="h-11 rounded-md border border-[#cbd5c5] px-3 font-normal outline-none transition focus:border-[#3f6f64]"
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Ex: Uber trabalho"
          value={description}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Valor
          <input
            className="h-11 rounded-md border border-[#cbd5c5] px-3 font-normal outline-none transition focus:border-[#3f6f64]"
            inputMode="decimal"
            onChange={(event) => setAmount(event.target.value)}
            placeholder="149,90"
            value={amount}
          />
        </label>

        <label className="grid gap-2 text-sm font-medium">
          Data
          <input
            className="h-11 rounded-md border border-[#cbd5c5] px-3 font-normal outline-none transition focus:border-[#3f6f64]"
            onChange={(event) => setDate(event.target.value)}
            type="date"
            value={date}
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-medium">
        Tipo
        <select
          className="h-11 rounded-md border border-[#cbd5c5] bg-white px-3 font-normal outline-none transition focus:border-[#3f6f64]"
          onChange={(event) => setType(event.target.value as TransactionType)}
          value={type}
        >
          <option value="expense">Despesa</option>
          <option value="income">Receita</option>
        </select>
      </label>

      <button
        className="mt-1 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#3f6f64] px-4 text-sm font-semibold text-white transition hover:bg-[#31594f]"
        type="submit"
        title="Adicionar transacao"
      >
        <PlusCircle size={18} />
        Adicionar transacao
      </button>
    </form>
  );
}
