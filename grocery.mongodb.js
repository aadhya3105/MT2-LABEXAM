// Run setup once in mongosh or MongoDB Compass.
use groceryDB;

db.items.insertMany([
  { id: 1, name: "Basmati Rice", category: "Grains", unit: "1 kg", price: 120, stock: 50 },
  { id: 2, name: "Toor Dal", category: "Pulses", unit: "1 kg", price: 160, stock: 0 },
  { id: 3, name: "Butter", category: "Dairy", unit: "100 g", price: 56, stock: 30 },
  { id: 4, name: "Milk", category: "Dairy", unit: "1 litre", price: 62, stock: 25 },
  { id: 5, name: "Wheat Flour", category: "Grains", unit: "5 kg", price: 240, stock: 0 },
  { id: 6, name: "Sugar", category: "Staples", unit: "1 kg", price: 48, stock: 35 }
]);

// Q5. New item
db.items.insertOne({
  id: 7,
  name: "Paneer",
  category: "Dairy",
  unit: "200 g",
  price: 85,
  stock: 20
});
print("Q5: Dairy items");
printjson(db.items.find({ category: "Dairy" }).toArray());

// Q6. Price search
print("Q6: Items priced from 50 to 130");
printjson(db.items.find(
  { price: { $gte: 50, $lte: 130 } },
  { _id: 0, name: 1, price: 1 }
).toArray());

// Q7. Available groceries
print("Q7: Available Grains and Staples sorted by price");
printjson(db.items.find(
  { category: { $in: ["Grains", "Staples"] }, stock: { $gte: 1 } }
).sort({ price: 1 }).toArray());

// Q8. Price revision
db.items.updateMany(
  { category: "Dairy" },
  { $inc: { price: 3 } }
);

db.items.updateOne(
  { id: 4 },
  { $addToSet: { tags: "fresh" } }
);

print("Q8: Dairy items after revision");
printjson(db.items.find({ category: "Dairy" }).toArray());

// Q9. End-of-day stock update
db.items.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8,
        name: "Cooking Oil",
        category: "Staples",
        unit: "1 litre",
        price: 180,
        stock: 15
      }
    }
  },
  {
    updateOne: {
      filter: { id: 1 },
      update: { $inc: { stock: -5 } }
    }
  },
  {
    updateOne: {
      filter: { id: 50 },
      update: {
        $set: { price: 99 },
        $setOnInsert: {
          id: 50,
          name: "Special Item",
          category: "Staples",
          unit: "1 pack",
          stock: 10
        }
      },
      upsert: true
    }
  },
  {
    deleteMany: {
      filter: { stock: 0 }
    }
  }
]);

print("Q9: Items after end-of-day stock update");
printjson(db.items.find().sort({ id: 1 }).toArray());
