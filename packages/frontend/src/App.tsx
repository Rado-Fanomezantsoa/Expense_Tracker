import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import PrivateRoute from './routes/PrivateRoute';
import IncomePage from './pages/IncomePage';
import CategoryPage from './pages/CategoryPage';
import Profile from './pages/Profile.tsx';

function App() {
  return (
    <Routes>
      {/* Page d’accueil */}
      <Route path="/" element={<Landing />} />

      {/* Dashboard protégé */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      {/*Category Page */}
      <Route
        path="/categories"
        element={
          <PrivateRoute>
            <CategoryPage />
          </PrivateRoute>
        }
      />

      {/* Income page */}
      <Route
        path="/incomes"
        element={
          <PrivateRoute>
            <IncomePage />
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
