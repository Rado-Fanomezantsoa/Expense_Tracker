import { useEffect, useState } from 'react';
import type { IncomeFormData } from '../components/forms/IncomeForm';
import { getIncomeById, getIncomes } from '../api/income';

export const useIncome = ({ id }: { id?: string | null }) => {
  const [incomes, setIncomes] = useState<IncomeFormData[]>([]);
  const [incomeById, setIncomeById] = useState<IncomeFormData | null>(null);
  const [isIncomesLoading, setIsIncomesLoading] = useState(false);
  const [isIncomeByIdLoading, setIsIncomeByIdLoading] = useState(false);

  useEffect(() => {
    // Fetch incomes from backend
    setIsIncomesLoading(true);
    (async () => {
      const data = await getIncomes();
      if (data) {
        setIncomes(data);
        setIsIncomesLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    // Fetch income by ID if ID is provided
    if (id) {
      setIsIncomeByIdLoading(true);
      (async () => {
        const data = await getIncomeById(id);
        if (data) {
          setIncomeById(data);
          setIsIncomeByIdLoading(false);
        }
      })();
    } else {
      setIncomeById(null);
    }
  }, [id]);

  const refetchIncomes = async () => {
    setIsIncomesLoading(true);
    const data = await getIncomes();
    if (data) {
      setIncomes(data);
      setIsIncomesLoading(false);
    }
  };

  return { incomes, incomeById, isIncomesLoading, isIncomeByIdLoading, refetchIncomes };
};
