import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { EnquiryModalProvider } from './context/EnquiryModalContext';
import { AuthProvider } from './context/AuthContext';
import { DirectorProvider } from './context/DirectorContext';
import { ToastProvider } from './components/NotificationToast';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { FloatingActions } from './components/FloatingActions';
import { ScrollToTop } from './components/ScrollToTop';
import { ProtectedRoute } from './components/ProtectedRoute';
import { RoleBasedRedirect } from './components/RoleBasedRedirect';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';

import { UserOverviewPage } from './pages/user/UserOverviewPage';
import { UserProfilePage } from './pages/user/UserProfilePage';
import { UserMachinesPage } from './pages/user/UserMachinesPage';
import { UserContractsPage } from './pages/user/UserContractsPage';
import { UserPmsHistoryPage } from './pages/user/UserPmsHistoryPage';
import { UserServiceRequestPage } from './pages/user/UserServiceRequestPage';
import { UserEnquiriesPage } from './pages/user/UserEnquiriesPage';
import { UserSupportPage } from './pages/user/UserSupportPage';

import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminCustomersPage } from './pages/admin/AdminCustomersPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminMachinesPage } from './pages/admin/AdminMachinesPage';
import { AdminContractsPage } from './pages/admin/AdminContractsPage';
import { AdminServiceRequestsPage } from './pages/admin/AdminServiceRequestsPage';
import { AdminEnquiriesPage } from './pages/admin/AdminEnquiriesPage';
import { AdminContactMessagesPage } from './pages/admin/AdminContactMessagesPage';
import { AdminDirectorProfilePage } from './pages/admin/AdminDirectorProfilePage';
import { AdminWebsiteContentPage } from './pages/admin/AdminWebsiteContentPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

/** Routes that render without the public navbar / footer. */
function isChromelessRoute(pathname: string): boolean {
  return (
    pathname.startsWith('/login') ||
    pathname.startsWith('/user') ||
    pathname.startsWith('/admin')
  );
}

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* ---------------- Public website ---------------- */}
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* ---------------- Auth ---------------- */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<RoleBasedRedirect />} />

        {/* ---------------- Customer portal ---------------- */}
        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute allow={['customer']}>
              <UserOverviewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/profile"
          element={
            <ProtectedRoute allow={['customer']}>
              <UserProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/machines"
          element={
            <ProtectedRoute allow={['customer']}>
              <UserMachinesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/contracts"
          element={
            <ProtectedRoute allow={['customer']}>
              <UserContractsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/services"
          element={
            <ProtectedRoute allow={['customer']}>
              <UserPmsHistoryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/service-request"
          element={
            <ProtectedRoute allow={['customer']}>
              <UserServiceRequestPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/enquiries"
          element={
            <ProtectedRoute allow={['customer']}>
              <UserEnquiriesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/support"
          element={
            <ProtectedRoute allow={['customer']}>
              <UserSupportPage />
            </ProtectedRoute>
          }
        />

        {/* ---------------- Admin console ---------------- */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminOverviewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/customers"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminCustomersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminProductsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/machines"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminMachinesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/contracts"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminContractsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/service-requests"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminServiceRequestsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/enquiries"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminEnquiriesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/contact-messages"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminContactMessagesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/director-profile"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminDirectorProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/website-content"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminWebsiteContentPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute allow={['admin']}>
              <AdminSettingsPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
};

const AppShell: React.FC = () => {
  const location = useLocation();
  const chromeless = isChromelessRoute(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#172B4D]">
      {!chromeless && <Navbar />}
      <main className="flex-1">
        <AnimatedRoutes />
      </main>
      {!chromeless && <Footer />}
      {!chromeless && <EnquiryModal />}
      {!chromeless && <FloatingActions />}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <DirectorProvider>
            <ToastProvider>
              <EnquiryModalProvider>
                <ScrollToTop />
                <AppShell />
              </EnquiryModalProvider>
            </ToastProvider>
          </DirectorProvider>
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
