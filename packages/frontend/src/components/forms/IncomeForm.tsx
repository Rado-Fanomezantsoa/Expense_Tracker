import { useState } from 'react';
import { Button } from '../ui/Button';

type IncomeFormData = {
  amount: string;
  date: string;
  source: string;
  description?: string;
};

type IncomeFormProps = {
  initialData?: IncomeFormData | null;
  onSubmit: (data: IncomeFormData) => Promise<void> | void;
  onCancel: () => Promise<void> | void;
};

function IncomeForm({ initialData, onSubmit, onCancel }: IncomeFormProps) {
  const [formData, setFormData] = useState<IncomeFormData>(
    initialData || {
      amount: '',
      date: '',
      source: '',
      description: '',
    },
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-4">
        <div className="w-1/2 space-y-4">
          {/* Montant */}
          <div>
            <label className="block text-sm text-gray-700">Amount</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-3 py-2 mt-1 text-sm"
              placeholder="Enter the amount"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm text-gray-700">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date.split('T')[0] || ''}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-3 py-2 mt-1 text-sm"
            />
          </div>

          {/* Source */}
          <div>
            <label className="block text-sm text-gray-700">Source</label>
            <input
              type="text"
              name="source"
              value={formData.source}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-3 py-2 mt-1 text-sm"
              placeholder="Ex: Salary, Sales, Investment"
            />
          </div>

          {/* Description (optionnelle) */}
          <div>
            <label className="block text-sm text-gray-700">Description (optional)</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2 mt-1 text-sm"
              placeholder="Add a note or details about this income"
            />
          </div>
        </div>
        <div className="w-1/2 flex items-center justify-center">
          <img src="/src/assets/photos/Revenu.png" alt="Income Illustration" />
        </div>
      </div>

      {/* Boutons */}
      <div className="flex justify-end space-x-2">
        <Button variant="secondary" type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" type="submit">
          Save
        </Button>
      </div>
    </form>
  );
}

export { IncomeForm, type IncomeFormProps, type IncomeFormData };
