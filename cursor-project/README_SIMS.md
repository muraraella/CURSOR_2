# Stock Inventory Management System (SIMS)

## ERD Design (what to draw on paper)

Entities and keys:

1. Spare_Part
   - PK: `SparePartID`
   - Attributes: `Name`, `Category`, `Quantity`, `UnitPrice`, `TotalPrice`
2. Stock_In
   - PK: `StockInID`
   - FK: `SparePartID` references `Spare_Part.SparePartID`
   - Attributes: `StockInQuantity`, `StockInDate`
3. Stock_Out
   - PK: `StockOutID`
   - FK: `SparePartID` references `Spare_Part.SparePartID`
   - Attributes: `StockOutQuantity`, `StockOutUnitPrice`, `StockOutTotalPrice`, `StockOutDate`

Cardinality:

- `Spare_Part (1) ----< (N) Stock_In`
- `Spare_Part (1) ----< (N) Stock_Out`

## MongoDB implementation used

Database name: `SIMS`  
Collections:
- `spareparts`
- `stockins`
- `stockouts`
- `users`
- `sessions`

## Project structure

- `backend-project` (Node.js + Express + MongoDB + Session auth)
- `frontend-project` (React + Tailwind + Axios)

## Backend quick start

1. Open `backend-project`
2. Copy `.env.example` to `.env`
3. Update values if needed
4. Run:
   - `npm install`
   - `npm run dev`

## Frontend quick start

1. Open `frontend-project`
2. Run:
   - `npm install`
   - `npm run dev`

## Implemented requirements

- Menu/pages: `SparePart`, `StockIn`, `StockOut`, `Reports`, `Logout`
- Responsive UI with Tailwind CSS
- Session-based login with encrypted passwords (bcrypt)
- Axios integration frontend <-> backend
- Insert operations for SparePart, StockIn, StockOut
- Retrieve, update, delete operations on StockOut
- Daily stock status report:
  - Spare Name
  - Stored Quantity
  - StockOut Quantity
  - Remaining Quantity
- Daily stock-out report
