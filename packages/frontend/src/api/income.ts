import type { IncomeFormData } from '../components/forms/IncomeForm';
import { INCOME_ENDPOINTS } from '../constants/income';

const apiVersion = import.meta.env.VITE_BACKEND_API_PREFFIX || '/api';
const baseUrl = `${import.meta.env.VITE_BACKEND_HOST || 'http://localhost:4000'}${apiVersion}`;
const token = localStorage.getItem('token') || '';

export const getIncomes = async () => {
  const res = await fetch(baseUrl + INCOME_ENDPOINTS.GET_INCOMES, {
    headers: {
      'Content-Type': 'application/json',
      authorization: `Bearer ${token}`,
    },
  });
  const data = await res.json();
  if (res.ok && data) {
    return data as IncomeFormData[];
  }
  return null;
};

export const getIncomeById = async (id: string) => {
  const res = await fetch(baseUrl + INCOME_ENDPOINTS.GET_INCOME_BY_ID(id), {
    headers: {
      'Content-Type': 'application/json',
      authorization: `Bearer ${token}`,
    },
  });
  const data = await res.json();
  if (res.ok && data) {
    return data as IncomeFormData;
  }
  return null;
};

export const createIncome = async (data: IncomeFormData) => {
  const res = await fetch(baseUrl + INCOME_ENDPOINTS.CREATE_INCOME, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.ok;
};

export const updateIncome = async (id: string, data: IncomeFormData) => {
  const res = await fetch(baseUrl + INCOME_ENDPOINTS.UPDATE_INCOME(id), {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.ok;
};

export const deleteIncome = async (id: string) => {
  const res = await fetch(baseUrl + INCOME_ENDPOINTS.DELETE_INCOME(id), {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      authorization: `Bearer ${token}`,
    },
  });
  return res.ok;
};
