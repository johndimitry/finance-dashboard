export function categorizeTransaction(description: string): string {
  const text = description
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  const rules: Array<[RegExp, string]> = [
    [/(salario|freelance|pix recebido|pagamento)/, "Receita"],
    [/(ifood|mercado|restaurante|padaria|lanche)/, "Alimentacao"],
    [/(uber|99|metro|onibus|combustivel|gasolina)/, "Transporte"],
    [/(aluguel|condominio|energia|internet|agua)/, "Moradia"],
    [/(netflix|spotify|cinema|show|game)/, "Lazer"],
    [/(farmacia|hospital|consulta|exame)/, "Saude"],
    [/(curso|faculdade|livro|udemy|alura)/, "Educacao"],
  ];

  return rules.find(([regex]) => regex.test(text))?.[1] ?? "Outros";
}
