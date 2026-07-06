import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute.jsx';
import LoginPage        from '@/pages/Login/LoginPage.jsx';
import DashboardPage    from '@/pages/Dashboard/DashboardPage.jsx';
import AppDetailPage    from '@/pages/AppDetail/AppDetailPage.jsx';
import SuperAdminPage   from '@/pages/SuperAdmin/SuperAdminPage.jsx';
import InvoiceAdminPage from '@/pages/InvoiceAdmin/InvoiceAdminPage.jsx';
import DebtorsCreditorsAdminPage from '@/pages/DebtorsCreditorsAdmin/DebtorsCreditorsAdminPage.jsx';
import ForgotPasswordPage from '@/pages/ForgotPassword/ForgotPasswordPage.jsx';
import NotFoundPage     from '@/pages/NotFound/NotFoundPage.jsx';
import TopNavbar        from '@/components/layout/TopNavbar/TopNavbar.jsx';
import Sidebar          from '@/components/layout/Sidebar/Sidebar.jsx';
import ToastContainer   from '@/components/organisms/ToastContainer/ToastContainer.jsx';
import { useAuth }      from '@/context/AuthContext.jsx';
import { cn }          from '@/utils/classNames.js';

function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen overflow-hidden bg-neutral-50 dark:bg-neutral-900 flex flex-col">
      <TopNavbar onMenuClick={() => setSidebarOpen(o => !o)} />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className={cn(
          'flex-1 flex flex-col min-w-0 overflow-y-auto transition-all duration-300',
          sidebarOpen ? 'md:ml-56' : 'md:ml-14'
        )}>
          {children}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

function RootRedirect() {
  const { isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                 element={<RootRedirect />} />
        <Route path="/login"            element={<LoginPage />} />
        <Route path="/forgot-password"  element={<ForgotPasswordPage />} />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <AppLayout><DashboardPage /></AppLayout>
          </ProtectedRoute>
        } />

        <Route path="/app/:appId" element={
          <ProtectedRoute>
            <AppLayout><AppDetailPage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/app/:appId/users" element={
          <ProtectedRoute>
            <AppLayout><AppDetailPage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/app/:appId/activity" element={
          <ProtectedRoute>
            <AppLayout><AppDetailPage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/super-admin" element={
          <ProtectedRoute>
            <AppLayout><SuperAdminPage /></AppLayout>
          </ProtectedRoute>
        } />

        <Route path="/invoice-admin" element={
          <ProtectedRoute>
            <AppLayout><InvoiceAdminPage /></AppLayout>
          </ProtectedRoute>
        } />

        <Route path="/debtors-creditors-admin" element={
          <ProtectedRoute>
            <AppLayout><DebtorsCreditorsAdminPage /></AppLayout>
          </ProtectedRoute>
        } />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
