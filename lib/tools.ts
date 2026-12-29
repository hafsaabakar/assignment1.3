import { z } from "zod";

const orderInput = z.object({
  orderId: z.string().regex(/^KG-\d{4}$/),
});

const productPriceInput = z.object({
  productName: z.string().trim().min(1),
});

export const tools = [
  {
    type: "function" as const,
    name: "get_order_status",
    description:
      "Look up one order by its number. Use it when the customer asks where an order is.",
    parameters: {
      type: "object",
      properties: {
        orderId: { type: "string", description: "Order number, such as KG-1001" },
      },
      required: ["orderId"],
    },
  },
  {
    type: "function" as const,
    name: "get_product_price",
    description:
      "Look up and return the current price of one product sold by Karachi Gadgets. Use it only when the customer asks for the price, rate, or cost of a specific product and provides productName. Do not use it for order tracking, shipping status, returns, refunds, damaged items, store hours, or greetings.",
    parameters: {
      type: "object",
      properties: {
        productName: {
          type: "string",
          description: "Name of the product, such as wireless mouse or mechanical keyboard",
        },
      },
      required: ["productName"],
    },
  },
];

const orders: Record<string, { status: string; arrives: string }> = {
  "KG-1001": { status: "shipped", arrives: "Tuesday" },
  "KG-1002": { status: "processing", arrives: "Friday" },
};

const products: Record<string, { name: string; pricePkr: number; currency: string }> = {
  "wireless mouse": { name: "Wireless Mouse", pricePkr: 3500, currency: "PKR" },
  "mechanical keyboard": { name: "Mechanical Keyboard", pricePkr: 12500, currency: "PKR" },
  "noise cancelling headphones": {
    name: "KG Noise Cancelling Headphones",
    pricePkr: 18900,
    currency: "PKR",
  },
};

export async function runTool(name: string, args: unknown) {
  if (name === "get_order_status") {
    const parsed = orderInput.safeParse(args);
    if (!parsed.success) return { error: "Order numbers look like KG-1001" };

    return orders[parsed.data.orderId] ?? { error: "Order not found" };
  }

  if (name === "get_product_price") {
    const parsed = productPriceInput.safeParse(args);
    if (!parsed.success) return { error: "Please provide a valid product name." };

    const key = parsed.data.productName.toLowerCase();
    return products[key] ?? { error: "Product not found" };
  }

  return { error: "Unknown tool" };
}
