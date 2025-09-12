import { Router } from 'express';
import { ReceiptController } from '../controllers/receiptController';

const router = Router();

const authenticateUser = (req: any, res: any, next: any) => {
  if (req.session && req.session.userId) {
    req.userId = req.session.userId;
    next();
  } else {
    res.status(401).json({ error: 'Non authentifié' });
  }
};

router.get('/:expenseId', authenticateUser, ReceiptController.getReceipt);
router.post('/:expenseId', authenticateUser, ReceiptController.uploadReceipt);
router.get('/info', ReceiptController.getUploadInfo);

export default router;