import express from "express";
import { db } from "./db.js";
import { cars } from "./schema.js";
import { eq } from "drizzle-orm";

const app = express();
const PORT = 3000;

const router = express.Router();

app.use(express.json());

// let cars = [
//   { id: 1, make: "Toyota", model: "Camry", year: 2022, price: 28000 },
//   { id: 2, make: "Tesla", model: "Model S", year: 2023, price: 25000 },
//   { id: 3, make: "Ford", model: "F-150", year: 2021, price: 35000 },
// ];

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.send("Hello from Car API!");
});

router.get("/cars", async (req, res) => {
  const all = await db.select().from(cars);
  res.json(all);
});

router.post("/cars", async (req, res) => {
  const { make, model, year, price } = req.body;

  if (!make || !model || !year || !price) {
    return res.status(400).json({
      error: "Please provide make, model, year, and price",
    });
  }

  const newCar = await db.insert(cars).values({
    make,
    model,
    year,
    price,
  }).returning();

  res.status(201).json(newCar[0]);
});

router.put("/cars/:id", async (req, res) => {
  const carId = parseInt(req.params.id);
  if (isNaN(carId) || carId < 1) {
    return res.status(404).json({ error: "Car not found" });
  }

  const { make, model, year, price } = req.body;
  const patch = {};       // Create an empty patch object(only include fields to be updated as said by the client)
  if (make !== undefined) patch.make = make;       
  if (model !== undefined) patch.model = model;
  if (year !== undefined) patch.year = parseInt(year);
  if (price !== undefined) patch.price = parseFloat(price);

  if (Object.keys(patch).length === 0) {
    return res.status(400).json({ error: "No fields to update" });
  }

  const updated = await db.update(cars).set(patch).where(eq(cars.id, carId)).returning();
  if (!updated.length) return res.status(404).json({ error: "Car not found" });
  res.json(updated[0]);
});

router.delete("/cars/:id", async (req, res) => {
  const carId = parseInt(req.params.id);
  if (isNaN(carId) || carId < 1) return res.status(404).json({ error: "Car not found" });

  const deleted = await db.delete(cars).where(eq(cars.id, carId)).returning();
  if (!deleted.length) return res.status(404).json({ error: "Car not found" });

  res.json({ message: "Car deleted successfully", car: deleted[0] });
});

router.get("/cars/:id", async (req, res) => {
  const carId = parseInt(req.params.id);
  if (isNaN(carId) || carId < 1) return res.status(404).json({ error: "Car not found" });

  const rows = await db.select().from(cars).where(eq(cars.id, carId));
  const car = rows[0];
  if (!car) return res.status(404).json({ error: "Car not found" });
  res.json(car);
});

app.use("/api/v1", router);

app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({
    error: "Something went wrong!",
    message: err.message,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
