const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors({ origin: "*" }));
app.use(express.json());

let orders = [
  {
    id: "ORD123",
    customer: "Vishal",
    status: "Shipped",
    delivery: "2026-03-25",
    location: "Chennai"
  },
  {
    id: "ORD456",
    customer: "Arun",
    status: "Out for Delivery",
    delivery: "2026-03-24",
    location: "Bangalore"
  }
];

app.get("/", (req, res) => {
  res.send("🚀 Order Tracking API is running...");
});

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.get("/track/:id", (req, res) => {
  const orderId = req.params.id.toUpperCase();

  console.log(`🔍 Tracking request for: ${orderId}`);

  const order = orders.find(o => o.id === orderId);

  if (order) {
    res.json({
      success: true,
      data: order
    });
  } else {
    res.status(404).json({
      success: false,
      message: "Order not found"
    });
  }
});

app.post("/order", (req, res) => {
  const { id, customer, status, delivery, location } = req.body;

  if (!id || !customer) {
    return res.status(400).json({
      message: "Order ID and Customer name required"
    });
  }

  const newOrder = {
    id: id.toUpperCase(),
    customer,
    status: status || "Processing",
    delivery: delivery || "Not assigned",
    location: location || "Warehouse"
  };

  orders.push(newOrder);

  res.json({
    message: "Order created successfully",
    order: newOrder
  });
});

// ✅ Update Order Status
app.put("/order/:id", (req, res) => {
  const orderId = req.params.id.toUpperCase();
  const { status } = req.body;

  const order = orders.find(o => o.id === orderId);

  if (order) {
    order.status = status || order.status;

    res.json({
      message: "Order updated",
      order
    });
  } else {
    res.status(404).json({ message: "Order not found" });
  }
});

// ✅ Delete Order
app.delete("/order/:id", (req, res) => {
  const orderId = req.params.id.toUpperCase();

  orders = orders.filter(o => o.id !== orderId);

  res.json({
    message: "Order deleted (if existed)"
  });
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});