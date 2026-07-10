import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ToastContainer } from './components/ui/ToastContainer';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AdminLayout } from './components/layout/AdminLayout';

import { Home } from './pages/public/Home';
import { About } from './pages/public/About';
import { Services } from './pages/public/Services';
import { Portfolio } from './pages/public/Portfolio';
import { Testimonials } from './pages/public/Testimonials';
import { Contact } from './pages/public/Contact';

import { Login } from './pages/admin/Login';
import { Dashboard } from './pages/admin/Dashboard';
import { Settings } from './pages/admin/Settings';
import { Projects } from './pages/admin/Projects';
import { ProjectForm } from './pages/admin/ProjectForm';
import { ServicesAdmin } from './pages/admin/Services';
import { ServiceForm } from './pages/admin/ServiceForm';
import { TestimonialsAdmin } from './pages/admin/Testimonials';
import { TestimonialForm } from './pages/admin/TestimonialForm';
import { Messages } from './pages/admin/Messages';
import { MediaLibrary } from './pages/admin/MediaLibrary';

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <DataProvider>
              <ToastContainer />
              <Routes>
                <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
                <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
                <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
                <Route path="/portfolio" element={<PublicLayout><Portfolio /></PublicLayout>} />
                <Route path="/testimonials" element={<PublicLayout><Testimonials /></PublicLayout>} />
                <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />

                <Route path="/admin/login" element={<Login />} />
                <Route path="/admin" element={<AdminLayout><Dashboard /></AdminLayout>} />
                <Route path="/admin/settings" element={<AdminLayout><Settings /></AdminLayout>} />
                <Route path="/admin/projects" element={<AdminLayout><Projects /></AdminLayout>} />
                <Route path="/admin/projects/new" element={<AdminLayout><ProjectForm /></AdminLayout>} />
                <Route path="/admin/projects/edit/:id" element={<AdminLayout><ProjectForm /></AdminLayout>} />
                <Route path="/admin/services" element={<AdminLayout><ServicesAdmin /></AdminLayout>} />
                <Route path="/admin/services/new" element={<AdminLayout><ServiceForm /></AdminLayout>} />
                <Route path="/admin/services/edit/:id" element={<AdminLayout><ServiceForm /></AdminLayout>} />
                <Route path="/admin/testimonials" element={<AdminLayout><TestimonialsAdmin /></AdminLayout>} />
                <Route path="/admin/testimonials/new" element={<AdminLayout><TestimonialForm /></AdminLayout>} />
                <Route path="/admin/testimonials/edit/:id" element={<AdminLayout><TestimonialForm /></AdminLayout>} />
                <Route path="/admin/messages" element={<AdminLayout><Messages /></AdminLayout>} />
                <Route path="/admin/media" element={<AdminLayout><MediaLibrary /></AdminLayout>} />
              </Routes>
            </DataProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
