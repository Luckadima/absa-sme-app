import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import LandingPage from './LandingPage.jsx'; // Assuming this is your LandingPage
import LoginPage from './LoginPage.jsx';
import DashboardPage from './DashboardPage.jsx'; // Corrected: Import Dashboard instead of DashboardPage
import NewApplication from './NewApplication.jsx'; // Ensure ApplicationPage is imported
import ViewApplications from './ViewApplications.jsx';
import DocumentsPage from './Documents.jsx';
import CreditScorePage from './CreditScorePage.jsx';
import Resources from './Resources.jsx';
import PaymentsPage from './PaymentsPage.jsx';
// import AdminDashboard from './adminDashboard.jsx';
// import AdminApplications from './AdminApplications.jsx';
// import AdminDocuments from './AdminDocuments.jsx';
// import ManageAccounts from './AdminManageAccounts.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} /> 
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/application" element={<NewApplication />} />  
        <Route path="/view" element={<ViewApplications />} /> 
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/credit-score" element={<CreditScorePage />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/payments" element={<PaymentsPage />} />  
        {/* <Route path="/adminDashboard" element={<AdminDashboard />} />
        <Route path="/adminApplications" element={<AdminApplications />} />
        <Route path="/adminDocuments" element={<AdminDocuments />} />
        <Route path="/manageAccounts" element={<ManageAccounts />} /> */}
      </Routes>
    </Router>
  </StrictMode>
);