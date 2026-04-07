function calculateGst(amount, mode) {
  const GST_RATE = 0.1;
  if (mode === "add") {
    const gst = amount * GST_RATE;
    return {
      mode: "add",
      originalAmount: amount,
      gstAmount: Math.round(gst * 100) / 100,
      totalAmount: Math.round((amount + gst) * 100) / 100,
      gstRate: "10%",
    };
  } else if (mode === "remove") {
    const original = amount / (1 + GST_RATE);
    const gst = amount - original;
    return {
      mode: "remove",
      gstInclusiveAmount: amount,
      gstAmount: Math.round(gst * 100) / 100,
      gstExclusiveAmount: Math.round(original * 100) / 100,
      gstRate: "10%",
    };
  }
  return { error: 'mode must be "add" or "remove"' };
}

if ("modelContext" in navigator) {
  navigator.modelContext.registerTool({
    name: "calculate_gst",
    description:
      'Add or remove Australian GST (10%) from an amount. Use mode "add" to get the GST-inclusive price, or "remove" to extract GST from a GST-inclusive price.',
    inputSchema: {
      type: "object",
      properties: {
        amount: { type: "number", description: "The dollar amount in AUD" },
        mode: {
          type: "string",
          enum: ["add", "remove"],
          description: '"add" to add GST, "remove" to extract GST',
        },
      },
      required: ["amount", "mode"],
    },
    execute: async ({ amount, mode }) => {
      if (typeof amount !== "number" || amount < 0) {
        return { error: "amount must be a non-negative number" };
      }
      return calculateGst(amount, mode);
    },
  });
  console.log(
    "%c[WebMCP] calculate_gst registered",
    "color: #6366f1; font-weight: bold",
  );
} else {
  console.warn(
    "[WebMCP] navigator.modelContext not available — tool not registered",
  );
}
