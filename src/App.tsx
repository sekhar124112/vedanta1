import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import DoctorsPage from './pages/DoctorsPage';
import AIServicesPage from './pages/AIServicesPage';
import ContactPage from './pages/ContactPage';
import AppointmentPage from './pages/AppointmentPage';
import DoctorProfilePage from './pages/DoctorProfilePage';
import PackagesPage from './pages/PackagesPage';
import AIHealthDashboard from './components/AIHealthDashboard';
import AISymptomChecker from './components/AISymptomChecker';
import PatientLoginPage from './pages/PatientLoginPage';
import BlogPage from './pages/BlogPage';
import NewsUpdatesPage from './pages/NewsUpdatesPage';
import VisitingHoursPage from './pages/VisitingHoursPage';
import AdmissionProcessPage from './pages/AdmissionProcessPage';
import WhatsAppButton from './components/WhatsAppButton';
import NephrologyUrologyPage from './pages/NephrologyUrologyPage';
import ShareYourStoryPage from './pages/ShareYourStoryPage';
// TODO: Uncomment and implement FAQsPage when available
// import FAQsPage from './pages/FAQsPage';
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white" itemScope itemType="https://schema.org/WebSite">
        <meta itemProp="url" content="https://vedantahospitals.in" />
        <meta itemProp="name" content="Vedanta Hospital - Best Multi-Specialty Hospital in Guntur" />
        <Navigation />
        <main role="main">
          <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:serviceId" element={<NephrologyUrologyPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/ai-services" element={<AIServicesPage />} />

          <Route path="/ai-services/symptom-checker" element={<AISymptomChecker />} />
          <Route path="/ai-dashboard" element={<AIHealthDashboard />} />
          <Route path="/ai-symptom-checker" element={<AISymptomChecker />} />
          <Route path="/patient-login" element={<PatientLoginPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/news" element={<NewsUpdatesPage />} />
          <Route path="/visiting-hours" element={<VisitingHoursPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="/doctor/:doctorName" element={<DoctorProfilePage />} />
          <Route path="/patient/login" element={<PatientLoginPage />} />
          <Route path="/forgot-password" element={<PatientLoginPage />} />
          <Route path="/patient/register" element={<PatientLoginPage />} />
          <Route path="/patient-info/visiting-hours" element={<VisitingHoursPage />} />
          <Route path="/patient-info/admission" element={<AdmissionProcessPage />} />
          <Route path="/share-your-story" element={<ShareYourStoryPage />} />
          {/* TODO: Uncomment when FAQsPage is implemented
          <Route path="/patient-info/faqs" element={<FAQsPage />} />
          */}
          <Route path="/doctors/:id" element={<DoctorProfilePage />} />
          {/* Advanced features routes have been removed as per requirements */}
        </Routes>
        </main>
        <Footer />


        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;