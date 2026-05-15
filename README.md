# Dashboard Financeiro

Aplicacao web para controle de financas pessoais com visualizacao de receitas, despesas, saldo, previsao simples de gastos e categorizacao automatica de transacoes.

## Stack

- Next.js
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React

## Funcionalidades

- Dashboard com cards de receitas, despesas, saldo e previsao.
- Grafico mensal comparando receitas e despesas.
- Grafico de gastos por categoria.
- Cadastro de novas transacoes.
- Categorizacao automatica por regras de texto.
- Busca por descricao ou categoria.
- Dados mockados para facilitar estudo e evolucao.

## Como Rodar

```bash
npm install
npm run dev
```

Acesse:

```txt
http://localhost:3000
```

## Estrutura Principal

```txt
src/
  app/
    page.tsx
    layout.tsx
    globals.css
  components/
    FinanceDashboard.tsx
    SummaryCards.tsx
    ExpenseChart.tsx
    CategoryChart.tsx
    TransactionForm.tsx
    TransactionsTable.tsx
  data/
    mock-transactions.ts
  lib/
    categorizer.ts
    finance.ts
    prediction.ts
  types/
    transaction.ts
```

## Proximas Melhorias

- Persistir transacoes com PostgreSQL e Prisma.
- Adicionar login de usuario.
- Criar importacao de CSV.
- Trocar previsao por regressao linear.
- Adicionar criptografia de dados sensiveis.
