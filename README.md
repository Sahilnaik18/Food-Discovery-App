# Local Food Discovery App 🍽️

Discover hidden local food gems — street stalls, home kitchens, and budget spots not on Google Maps.

## Setup

### Backend
```bash
cd backend
npm install
npm start
# Server runs on http://localhost:3000
```

### Frontend
```bash
cd frontend
npm install
npx expo start
```

> If running on a physical device, update `BASE_URL` in `frontend/services/api.js`
> from `localhost` to your machine's local IP (e.g. `http://192.168.1.10:3000/api`)

## API Endpoints

| Method | Endpoint         | Description        |
|--------|------------------|--------------------|
| GET    | /api/foods       | Get all food spots |
| POST   | /api/foods       | Add a new spot     |
| GET    | /api/foods/:id   | Get spot by ID     |

## POST /api/foods — Required Body

```json
{
  "name": "Ramesh Dosa Corner",
  "description": "Crispy masala dosas...",
  "priceRange": "₹30-₹80",
  "rating": 4.5,
  "image": "https://...",
  "latitude": 12.9716,
  "longitude": 77.5946,
  "addedBy": "Arjun"
}
```
