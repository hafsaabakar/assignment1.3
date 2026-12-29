import { z } from "zod";

const orderInput = z.object({
  orderId: z.string().trim().regex(/^KG-\d{4}$/),
});

const productPriceInput = z.object({
  productName: z.string().trim().min(1).max(120),
});

export const tools = [
  {
    type: "function" as const,
    name: "get_order_status",
    description:
      "Look up one order by its ID (e.g., KG-1001). Use only when the customer asks for order status or delivery location.",
    parameters: {
      type: "object",
      properties: {
        orderId: { type: "string", description: "Order ID like KG-1001" },
      },
      required: ["orderId"],
    },
  },
  {
    type: "function" as const,
    name: "get_product_price",
    description:
      "Look up the current price of one Karachi Gadgets product by productName. Use only for price/cost questions with a product name; do not use for order tracking, returns, store hours, or greetings.",
    parameters: {
      type: "object",
      properties: {
        productName: { type: "string", description: "Product name" },
      },
      required: ["productName"],
    },
  },
];

const orders: Record<string, { status: string; arrives: string }> = {
  "KG-1001": { status: "shipped", arrives: "Tuesday" },
  "KG-1002": { status: "processing", arrives: "Friday" },
};

// Made-up catalog items (at least two required)
const products: Record<string, { productName: string; price: number; currency: string }> = {
  "aerobuds x1": { productName: "AeroBuds X1", price: 6400, currency: "PKR" },
  "voltcharge 65w": { productName: "VoltCharge 65W", price: 4900, currency: "PKR" },
  "novaglide mouse": { productName: "NovaGlide Mouse", price: 3200, currency: "PKR" },
};

export async function runTool(name: string, args: unknown) {
  if (name === "get_order_status") {
    const parsed = orderInput.safeParse(args);
    if (!parsed.success) return { error: "Invalid orderId" };
    return orders[parsed.data.orderId] ?? { error: "Order not found" };
  }

  if (name === "get_product_price") {
    const parsed = productPriceInput.safeParse(args);
    if (!parsed.success) return { error: "Invalid productName" };
    const key = parsed.data.productName.toLowerCase();
    return products[key] ?? { error: "Product not found" };
  }

  return { error: "Unknown tool" };
}
