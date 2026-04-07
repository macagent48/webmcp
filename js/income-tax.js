// Australian income tax calculation (FY2024-25)
// Registers calculate_income_tax via WebMCP imperative API

function calculateIncomeTax(income) {
  let tax = 0;
  if (income <= 18200) {
    tax = 0;
  } else if (income <= 45000) {
    tax = (income - 18200) * 0.19;
  } else if (income <= 135000) {
    tax = 5092 + (income - 45000) * 0.325;
  } else if (income <= 190000) {
    tax = 34325 + (income - 135000) * 0.37;
  } else {
    tax = 54325 + (income - 190000) * 0.45;
  }

  const medicare = income > 26000 ? income * 0.02 : 0;

  let lito = 0;
  if (income <= 37500) lito = 700;
  else if (income <= 45000) lito = 700 - (income - 37500) * 0.05;
  else if (income <= 66667) lito = 325 - (income - 45000) * 0.015;

  const taxAfterOffset = Math.max(0, tax - lito);
  const totalTax = taxAfterOffset + medicare;
  const netIncome = income - totalTax;
  const effectiveRate = income > 0 ? ((totalTax / income) * 100).toFixed(1) : 0;

  return {
    grossIncome: income,
    incomeTax: Math.round(taxAfterOffset),
    medicareLevy: Math.round(medicare),
    litoOffset: Math.round(lito),
    totalTax: Math.round(totalTax),
    netIncome: Math.round(netIncome),
    effectiveRate: `${effectiveRate}%`,
    financialYear: "2024-25",
  };
}

if ("modelContext" in navigator) {
  navigator.modelContext.registerTool({
    name: "calculate_income_tax",
    description:
      "Calculate Australian income tax liability for a given gross income. Returns tax breakdown including Medicare levy, LITO offset, total tax, and net income for FY2024-25.",
    inputSchema: {
      type: "object",
      properties: {
        income: {
          type: "number",
          description: "Annual gross income in Australian dollars",
        },
      },
      required: ["income"],
    },
    execute: async ({ income }) => {
      if (typeof income !== "number" || income < 0) {
        return { error: "income must be a non-negative number" };
      }
      return calculateIncomeTax(income);
    },
  });
  console.log(
    "%c[WebMCP] calculate_income_tax registered",
    "color: #6366f1; font-weight: bold",
  );
} else {
  console.warn(
    "[WebMCP] navigator.modelContext not available — tool not registered",
  );
}
