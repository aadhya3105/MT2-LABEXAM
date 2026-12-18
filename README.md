# Neighbourhood Grocery Store Application

MT2 Lab Examination (Set I) project for the Node.js, Express.js, and MongoDB lab.

## Project setup

```powershell
npm install
```

## Part A: Express API

Run:

```powershell
node expressApp.js
```

The server runs at http://localhost:4000.

| Method | URL | Description |
| --- | --- | --- |
| GET | `/` | Store welcome HTML |
| GET | `/timings` | Store name and opening hours |
| GET | `/items` | All items |
| GET | `/items/low-stock` | Items with stock below 10 |
| GET | `/items/:id` | One item |
| POST | `/items` | Add an item |
| PUT | `/items/:id` | Update an item without changing its id |
| DELETE | `/items/:id` | Delete an item |

## Part B: MongoDB

Start MongoDB and open `grocery.mongodb.js` in MongoDB Compass or run it with mongosh:

```text
load("grocery.mongodb.js")
```

The script switches to `groceryDB`, creates the initial stock, and contains the ordered solutions for Q5-Q9. Run the setup once, or run the script in an empty database.

## Notes

Part A uses an in-memory JavaScript array and does not require MongoDB. The `screenshots/` folder contains lab evidence.
