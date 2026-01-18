import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import { ToastProvider } from './components/Toast';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BuilderListMantine from './pages/BuilderListMantine';
import BuilderPageMantine from './pages/BuilderPageMantine';
import BuilderIntegrations from './pages/BuilderIntegrations';
import BuilderGateways from './pages/BuilderGateways';
import PublicCheckout from './pages/PublicCheckout';
import LandingTest from './pages/LandingTest';

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Rotas públicas */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/checkout/:slug" element={<PublicCheckout />} />
            <Route path="/landing-test" element={<LandingTest />} />

            {/* Rotas protegidas */}
            <Route path="/" element={<Navigate to="/builder" replace />} />
            <Route path="/builder" element={<PrivateRoute><BuilderListMantine /></PrivateRoute>} />
            <Route path="/builder/:id" element={<PrivateRoute><BuilderPageMantine /></PrivateRoute>} />
            <Route path="/builder/:id/integrations" element={<PrivateRoute><BuilderIntegrations /></PrivateRoute>} />
            <Route path="/builder/gateways" element={<PrivateRoute><BuilderGateways /></PrivateRoute>} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
