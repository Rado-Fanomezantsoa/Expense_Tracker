import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs/promises';

interface AuthenticatedRequest extends Request {
  userId?: string;
}

export class ReceiptController {
  private static readonly ALLOWED_FORMATS = ['.jpg', '.jpeg', '.png', '.pdf'];
  private static readonly MAX_FILE_SIZE = 5 * 1024 * 1024;
  private static readonly ALLOWED_MIME_TYPES = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'application/pdf'
  ];

  static async getReceipt(req: AuthenticatedRequest, res: Response) {
    try {
      const { expenseId } = req.params;
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ error: 'Utilisateur non authentifié' });
      }

      if (!expenseId) {
        return res.status(400).json({ error: 'ID de dépense manquant' });
      }

      const expense = await ReceiptController.getExpenseFromDB(expenseId, userId);

      if (!expense) {
        return res.status(404).json({ error: 'Dépense non trouvée' });
      }

      if (expense.userId !== userId) {
        return res.status(403).json({ error: 'Accès non autorisé à ce reçu' });
      }

      if (!expense.receiptUrl) {
        return res.status(404).json({ error: 'Aucun reçu trouvé pour cette dépense' });
      }

      const filePath = path.join(process.cwd(), 'uploads', 'receipts', expense.receiptUrl);

      try {
        await fs.access(filePath);

        const ext = path.extname(filePath).toLowerCase();
        let contentType = 'application/octet-stream';

        switch (ext) {
          case '.pdf':
            contentType = 'application/pdf';
            break;
          case '.jpg':
          case '.jpeg':
            contentType = 'image/jpeg';
            break;
          case '.png':
            contentType = 'image/png';
            break;
        }

        const fileBuffer = await fs.readFile(filePath);

        res.setHeader('Content-Type', contentType);
        res.setHeader('Content-Disposition', `inline; filename="${path.basename(filePath)}"`);
        res.send(fileBuffer);

      } catch (fileError) {
        console.error('Erreur lors de la lecture du fichier:', fileError);
        return res.status(404).json({ error: 'Fichier de reçu non trouvé' });
      }

    } catch (error) {
      console.error('Erreur dans getReceipt:', error);
      res.status(500).json({ error: 'Erreur interne du serveur' });
    }
  }

  private static validateFile(file: any): { isValid: boolean; error?: string } {
    if (file.size > ReceiptController.MAX_FILE_SIZE) {
      return {
        isValid: false,
        error: `Fichier trop volumineux. Taille maximale autorisée: ${ReceiptController.MAX_FILE_SIZE / (1024 * 1024)}MB`
      };
    }

    if (!ReceiptController.ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      return {
        isValid: false,
        error: 'Format de fichier non autorisé. Formats acceptés: JPG, PNG, PDF'
      };
    }

    const ext = path.extname(file.originalname).toLowerCase();
    if (!ReceiptController.ALLOWED_FORMATS.includes(ext)) {
      return {
        isValid: false,
        error: 'Extension de fichier non autorisée. Extensions acceptées: .jpg, .jpeg, .png, .pdf'
      };
    }

    return { isValid: true };
  }

  static async uploadReceipt(req: AuthenticatedRequest, res: Response) {
    try {
      const { expenseId } = req.params;
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ error: 'Utilisateur non authentifié' });
      }

      if (!expenseId) {
        return res.status(400).json({ error: 'ID de dépense manquant' });
      }

      if (!req.body.file) {
        return res.status(400).json({
          error: 'Aucun fichier fourni',
          supportedFormats: 'JPG, PNG, PDF',
          maxSize: '5MB'
        });
      }

      const validation = ReceiptController.validateFile(req.body.file);
      if (!validation.isValid) {
        return res.status(400).json({
          error: validation.error,
          supportedFormats: 'JPG, PNG, PDF',
          maxSize: '5MB'
        });
      }

      const expense = await ReceiptController.getExpenseFromDB(expenseId, userId);

      if (!expense) {
        return res.status(404).json({ error: 'Dépense non trouvée' });
      }

      if (expense.userId !== userId) {
        return res.status(403).json({ error: 'Accès non autorisé' });
      }

      const timestamp = Date.now();
      const randomString = Math.random().toString(36).substring(2);
      const ext = path.extname(req.body.file.originalname);
      const filename = `receipt-${expenseId}-${timestamp}-${randomString}${ext}`;

      const uploadsDir = path.join(process.cwd(), 'uploads', 'receipts');
      await fs.mkdir(uploadsDir, { recursive: true });

      const filePath = path.join(uploadsDir, filename);

      res.json({
        message: 'Reçu uploadé avec succès',
        receiptUrl: filename,
        fileInfo: {
          originalName: req.body.file.originalname,
          size: req.body.file.size,
          type: req.body.file.mimetype
        }
      });

    } catch (error) {
      console.error('Erreur dans uploadReceipt:', error);
      res.status(500).json({ error: 'Erreur interne du serveur' });
    }
  }

  private static async getExpenseFromDB(expenseId: string, userId: string) {
    return {
      id: expenseId,
      receiptUrl: 'sample-receipt.pdf',
      userId: userId
    };
  }

  static getUploadInfo(req: Request, res: Response) {
    res.json({
      supportedFormats: ['JPG', 'JPEG', 'PNG', 'PDF'],
      maxFileSize: '5MB',
      maxFileSizeBytes: ReceiptController.MAX_FILE_SIZE,
      allowedExtensions: ReceiptController.ALLOWED_FORMATS,
      allowedMimeTypes: ReceiptController.ALLOWED_MIME_TYPES
    });
  }
}