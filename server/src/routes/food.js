import express from 'express';
const router = express.Router();

const menuItems = [
  { id: 'f1', name: 'Dal Rice Thali', category: 'LUNCH', price: 120, description: 'Traditional thali with dal, rice, and vegetable curry.' },
  { id: 'f2', name: 'Paneer Curry', category: 'DINNER', price: 180, description: 'Creamy paneer cubes in tomato gravy.' },
  { id: 'f3', name: 'Chicken Biryani', category: 'DINNER', price: 250, description: 'Spiced basmati rice with tender chicken.' }
];

// GET: All menu items
router.get('/menu', (req, res) => {
  res.json(menuItems);
});

// POST: Create food order
router.post('/orders', (req, res) => {
  const { items, totalAmount, userId } = req.body;
  const newOrder = {
    id: Math.random().toString(36).substr(2, 9),
    userId,
    items,
    totalAmount,
    status: 'PENDING',
    createdAt: new Date().toISOString()
  };
  res.status(201).json({ message: 'Order placed successfully', order: newOrder });
});

export default router;
