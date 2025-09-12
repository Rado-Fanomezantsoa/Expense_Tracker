import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import PrivateRoute from './routes/PrivateRoute';
import IncomePage from './pages/IncomePage';
import CategoryPage from './pages/CategoryPage';
import ExpensesPage from './pages/ExpensesPage';
import ExpenseFormPage from './pages/ExpenseFormPage';
import Receipt from './components/Receipt.tsx';
import Profile from './pages/Profile.tsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/categories"
        element={
          <PrivateRoute>
            <CategoryPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/incomes"
        element={
          <PrivateRoute>
            <IncomePage />
          </PrivateRoute>
        }
      />
      <Route
        path="/expenses"
        element={
          <PrivateRoute>
            <ExpensesPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/expenses/new"
        element={
          <PrivateRoute>
            <ExpenseFormPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/expenses/:id/edit"
        element={
          <PrivateRoute>
            <ExpenseFormPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/expenses/receipt/:idExpense"
        element={
        <PrivateRoute>
          <Receipt />
        </PrivateRoute>
        }
      />
        <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
/>
      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;