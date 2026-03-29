import { Router, type IRouter } from "express";
import { db, ordersTable } from "@workspace/db";
import { CreateOrderBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/orders", async (req, res) => {
  const parsed = CreateOrderBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { items, customerName, phone, address, paymentMethod, total } = parsed.data;

  try {
    const [order] = await db
      .insert(ordersTable)
      .values({
        customerName,
        phone,
        address,
        paymentMethod,
        items,
        total: String(total),
        status: "pending",
      })
      .returning();

    res.status(201).json({
      id: order.id,
      items: order.items,
      customerName: order.customerName,
      phone: order.phone,
      address: order.address,
      paymentMethod: order.paymentMethod,
      total: Number(order.total),
      status: order.status,
      createdAt: order.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create order");
    res.status(500).json({ error: "Failed to create order" });
  }
});

export default router;
