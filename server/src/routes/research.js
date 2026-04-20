import express from 'express';
const router = express.Router();

// Mock Research Orders Database
let researchOrders = [
  {
    id: '1',
    title: 'Impact of AI on Healthcare',
    status: 'REPORT_READY',
    similarityScore: 12,
    resultsData: {
      internet: 5,
      publications: 4,
      studentPapers: 3
    },
    createdAt: new Date().toISOString()
  }
];

// POST: Upload document (Mock)
router.post('/upload', (req, res) => {
  const { title } = req.body;
  const newOrder = {
    id: Math.random().toString(36).substr(2, 9),
    title: title || 'Untitled Research',
    status: 'RECEIVED',
    similarityScore: null,
    createdAt: new Date().toISOString()
  };
  
  researchOrders.push(newOrder);

  // Mock Background Job for Turnitin Integration
  setTimeout(() => {
    const orderIndex = researchOrders.findIndex(o => o.id === newOrder.id);
    if (orderIndex !== -1) {
      researchOrders[orderIndex].status = 'FILE_VALIDATED';
      
      setTimeout(() => {
        researchOrders[orderIndex].status = 'PROCESSING';
        
        setTimeout(() => {
          researchOrders[orderIndex].status = 'REPORT_READY';
          researchOrders[orderIndex].similarityScore = Math.floor(Math.random() * 30);
          researchOrders[orderIndex].resultsData = {
            internet: Math.floor(Math.random() * 15),
            publications: Math.floor(Math.random() * 10),
            studentPapers: Math.floor(Math.random() * 5)
          };
        }, 5000);
      }, 3000);
    }
  }, 2000);

  res.status(201).json({ message: 'File uploaded successfully', order: newOrder });
});

// GET: All research orders
router.get('/orders', (req, res) => {
  res.json(researchOrders);
});

// GET: Specific order tracking
router.get('/orders/:id', (req, res) => {
  const order = researchOrders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

export default router;
