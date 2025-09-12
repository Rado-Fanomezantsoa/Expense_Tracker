import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, ArrowLeft, Loader, AlertCircle, FileText } from 'lucide-react';

interface Expense {
  id: string;
  amount: number;
  date: string;
  categoryId: string;
  description: string | null;
  type: "ONE_TIME" | "RECURRING";
  receiptUrl: string | null;
  receiptType?: 'pdf' | 'image' | null;
  createdAt: string;
  startDate: string | null;
  endDate: string | null;
  userId: string;
  category: {
    id: string;
    name: string;
  } | null;
}

function Receipt() {
  const { idExpense } = useParams<{ idExpense: string }>();
  const navigate = useNavigate();
  const [receiptUrl, setReceiptUrl] = useState<string | null>(null);
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const SUPPORTED_FORMATS = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  useEffect(() => {
    fetchReceipt();
  }, [idExpense]);

  useEffect(() => {
    return () => {
      if (receiptUrl) {
        URL.revokeObjectURL(receiptUrl);
      }
    };
  }, [receiptUrl]);

  const fetchReceipt = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:4000/api/receipts/${idExpense}`, {
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Failed to fetch receipt');
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setReceiptUrl(url);
      setError('');
    } catch (err) {
      setError('Error fetching receipt or you do not have access');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (receiptUrl) {
      const link = document.createElement('a');
      link.href = receiptUrl;
      link.download = `receipt-${idExpense}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <section className="py-16 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/expenses')}
            className="flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium"
          >
            <ArrowLeft size={20} />
            Retour aux dépenses
          </button>
        </div>

        <h2 className="text-3xl font-bold text-purple-950 mb-8 text-center">Receipt</h2>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-2">
            <FileText className="text-blue-600 mt-0.5" size={16} />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Formats supportés:</p>
              <p>• JPG, PNG, PDF</p>
              <p>• Taille maximale: 5MB</p>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader className="animate-spin h-8 w-8 text-purple-600 mb-4" />
            <p className="text-gray-600">Loading receipt...</p>
          </div>
        ) : error ? (
          <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-lg text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <AlertCircle size={20} />
              {error}
            </div>
            <button
              onClick={() => navigate('/expenses')}
              className="mt-4 bg-purple-950 text-white px-4 py-2 rounded-lg hover:bg-purple-800 transition"
            >
              Retour aux dépenses
            </button>
          </div>
        ) : receiptUrl ? (
          <div className="flex flex-col items-center gap-4">
            <div className="bg-gray-100 p-4 rounded-lg w-full">
              {receiptUrl.includes('.pdf') ? (
                <iframe
                  src={receiptUrl}
                  title="Receipt"
                  className="w-full h-96 border rounded-lg"
                />
              ) : (
                <div className="flex justify-center">
                  <img
                    src={receiptUrl}
                    alt="Receipt"
                    className="max-w-full h-auto rounded-lg"
                  />
                </div>
              )}
            </div>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 bg-purple-950 text-white px-6 py-2 rounded-lg hover:bg-purple-800 transition"
            >
              <Download size={18} />
              Download Receipt
            </button>
          </div>
        ) : (
          <div className="text-center py-16">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">No receipt available for this expense</p>
            <p className="text-sm text-gray-500">Supported formats: JPG, PNG, PDF (max 5MB)</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Receipt;