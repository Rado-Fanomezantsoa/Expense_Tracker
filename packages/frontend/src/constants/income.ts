export const INCOME_ENDPOINTS = {
    GET_INCOMES: '/incomes',
    GET_INCOME_BY_ID: (id: string) => `/incomes/${id}`,
    CREATE_INCOME: '/incomes/new',
    UPDATE_INCOME: (id: string) => `/incomes/${id}/edit`,
    DELETE_INCOME: (id: string) => `/incomes/${id}`,
}