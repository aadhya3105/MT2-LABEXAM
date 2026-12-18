import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

let items = [
  { id: 1, name: "Basmati Rice", category: "Grains", unit: "1 kg", price: 120, stock: 50 },
  { id: 2, name: "Toor Dal", category: "Pulses", unit: "1 kg", price: 160, stock: 0 },
  { id: 3, name: "Butter", category: "Dairy", unit: "100 g", price: 56, stock: 30 }
];

app.get("/", (request, response) => {
  response.status(200).send("<h1>Welcome to the Neighbourhood Grocery Store</h1>");
});

app.get("/timings", (request, response) => {
  response.status(200).send("<h1>Neighbourhood Grocery Store</h1><p>Opening hours: 8:00 AM - 9:00 PM</p>");
});

app.get("/items/low-stock", (request, response) => {
  response.status(200).json(items.filter((item) => item.stock < 10));
});

app.get("/items", (request, response) => {
  response.status(200).json(items);
});

app.get("/items/:id", (request, response) => {
  const item = items.find((entry) => entry.id === Number(request.params.id));
  if (!item) {
    return response.status(404).json({ message: "Item not found" });
  }
  return response.status(200).json(item);
});

app.post("/items", (request, response) => {
  const requiredFields = ["id", "name", "category", "unit", "price", "stock"];
  const missingField = requiredFields.find((field) => request.body[field] === undefined);

  if (missingField) {
    return response.status(400).json({ message: `Missing required field: ${missingField}` });
  }

  if (typeof request.body.price !== "number" || request.body.price <= 0) {
    return response.status(400).json({ message: "Price must be a positive number" });
  }

  if (items.some((item) => item.id === Number(request.body.id))) {
    return response.status(409).json({ message: "Item id already exists" });
  }

  const newItem = {
    id: Number(request.body.id),
    name: request.body.name,
    category: request.body.category,
    unit: request.body.unit,
    price: request.body.price,
    stock: request.body.stock
  };
  items.push(newItem);
  return response.status(201).json({ message: "Item added successfully", item: newItem });
});

app.put("/items/:id", (request, response) => {
  const itemIndex = items.findIndex((item) => item.id === Number(request.params.id));
  if (itemIndex === -1) {
    return response.status(404).json({ message: "Item not found" });
  }

  const routeId = items[itemIndex].id;
  items[itemIndex] = { ...items[itemIndex], ...request.body, id: routeId };
  return response.status(200).json(items[itemIndex]);
});

app.delete("/items/:id", (request, response) => {
  const itemIndex = items.findIndex((item) => item.id === Number(request.params.id));
  if (itemIndex === -1) {
    return response.status(404).json({ message: "Item not found" });
  }

  const deletedItem = items.splice(itemIndex, 1)[0];
  return response.status(200).json({ message: "Item deleted successfully", item: deletedItem });
});

app.use((request, response) => {
  response.status(404).json({ message: "Route not found" });
});

app.use((error, request, response, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return response.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(error);
  return response.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
