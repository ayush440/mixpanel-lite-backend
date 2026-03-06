import express from 'express';
const router = express.Router();
import { trackEvent, getChartData, getBreakdownData, exportCSV, seedData } from '../controllers/analytics.controller.js';

router.post('/track', trackEvent);
router.get('/chart', getChartData);
router.get('/breakdown', getBreakdownData);
router.get('/export', exportCSV);
router.get('/seed', seedData);

export default router;
