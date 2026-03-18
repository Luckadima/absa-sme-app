import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// SVG Icons
const BellIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
);

const UserCircleIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5.52 19c.64-2.2 1.84-3.38 3.48-4.32 1.04-.6 2.15-.98 3.19-.98.81 0 1.59.21 2.3.51 1.64.7 2.84 1.82 3.48 4.02"></path>
    <circle cx="12" cy="7.5" r="4.5"></circle>
  </svg>
);

const FileIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
  </svg>
);

const ClockIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const ExclamationIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const ArrowRightIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const UploadIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="17 8 12 3 7 8"></polyline>
    <line x1="12" y1="3" x2="12" y2="15"></line>
  </svg>
);

const DocumentsPage = () => {
  const navigate = useNavigate();
  const [selectedDocumentType, setSelectedDocumentType] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    let isValid = true;

    if (!selectedDocumentType) {
      alert('Please select a document type.');
      isValid = false;
    }
    if (isValid && !selectedFile) {
      alert('Please select a file to upload.');
      isValid = false;
    }

    if (isValid) {
      alert('Document uploaded successfully!');
      setSelectedDocumentType('');
      setSelectedFile(null);
    }
  };

  const handleScrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const documentTypes = [
    { value: 'financialStatements', label: 'Financial Statements' },
    { value: 'bankStatements', label: 'Bank Statements' },
    { value: 'taxClearance', label: 'Tax Clearance Certificate' },
    { value: 'businessRegistration', label: 'Business Registration Documents' },
    { value: 'directorId', label: 'Director ID Copy' },
    { value: 'contract', label: 'Contract / Order' },
    { value: 'cv', label: 'CV' },
    { value: 'other', label: 'Other Supporting Document' }
  ];

  const documentsData = [
    {
      name: 'Financial Statements - 2024_Final.pdf',
      type: 'Financial Statements',
      uploadDate: '2025-03-15',
      status: 'Verified',
      statusColor: 'verified'
    },
    {
      name: 'Bank Statement - Feb 2025_NetworkNav.pdf',
      type: 'Bank Statements',
      uploadDate: '2025-03-10',
      status: 'Pending',
      statusColor: 'pending'
    },
    {
      name: 'CIPC_Reg_Cert.pdf',
      type: 'Business Registration',
      uploadDate: '2025-03-05',
      status: 'Verified',
      statusColor: 'verified'
    },
    {
      name: 'Director_ID_Copy_Obscured.jpg',
      type: 'Director ID',
      uploadDate: '2025-03-01',
      status: 'Action Required',
      statusColor: 'action'
    }
  ];

  // Navigation handlers
  const handleDashboardClick = () => navigate('/dashboard');
  const handleApplicationsClick = () => navigate('/applications');
  const handleDocumentsClick = () => navigate('/documents');
  const handlePaymentsClick = () => navigate('/payments');
  const handleResourcesClick = () => navigate('/resources');

  return (
    <div className="dashboard-container">
      <style>{`
        .dashboard-container {
          font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
          background-color: #f2f2f2;
          color: #333;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* Header Styles */
        .dashboard-header {
          background: #fff;
          padding: 10px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          border-bottom: 1px solid #e0e0e0;
        }

        .dashboard-header-left {
          display: flex;
          align-items: center;
          position: relative;
        }

        .dashboard-logo-tagline {
          display: flex;
          flex-direction: column;
          font-weight: bold;
          font-size: 10px;
          line-height: 1.1;
          color: #4a4a4a;
          position: absolute;
          right: 60px;
          white-space: nowrap;
          text-align: right; /* Add this line to align text to the right */
        }

        .dashboard-absa-logo-img {
          height: 35px;
          width: 80px;
          background-image: url('/absa-logo.jpeg');
          background-size: contain;
          background-repeat: no-repeat;
          background-position: center;
          margin-left: 10px;
        }

        .dashboard-nav-links {
          display: flex;
          align-items: center;
          gap: 25px;
          margin-left: 30px;
        }

        .dashboard-nav-links a {
          text-decoration: none;
          color: #555;
          font-size: 14px;
          font-weight: 500;
          padding: 5px 0;
          transition: color 0.3s ease, border-bottom-color 0.3s ease;
        }

        .dashboard-nav-links a:hover, .dashboard-nav-links a.active {
          color: #800020;
          border-bottom: 2px solid #800020;
        }

        .dashboard-header-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 5px;
          display: flex;
          align-items: center;
          color: #555;
          transition: color 0.3s ease;
        }

        .icon-btn:hover {
          color: #800020;
        }

        .dashboard-user-info {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          font-weight: bold;
          color: #333;
        }

        .dashboard-user-info svg {
          color: #800020;
        }

        /* Main Content */
        .dashboard-main-content {
          padding: 30px 40px;
          flex-grow: 1;
        }

        .dashboard-welcome-section {
          background-color: #800020;
          color: white;
          padding: 25px 30px;
          border-radius: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .dashboard-welcome-section h1 {
          font-size: 2rem;
          margin: 0;
          font-weight: bold;
        }

        .dashboard-welcome-section p {
          font-size: 1rem;
          margin: 5px 0 0;
          color: #f0f0f0;
        }

        /* Summary Cards */
        .dashboard-summary-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
          margin-bottom: 30px;
        }

        .dashboard-card {
          background: #fff;
          border-radius: 8px;
          padding: 25px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
        }

        .dashboard-card h3 {
          font-size: 1.2rem;
          margin-top: 0;
          margin-bottom: 10px;
          color: #555;
        }

        .dashboard-card .main-value {
          font-size: 2.5rem;
          font-weight: bold;
          color: #333;
          margin-bottom: 10px;
        }

        .dashboard-card .sub-text {
          font-size: 0.9rem;
          color: #777;
          margin-bottom: 20px;
        }

        .dashboard-card .view-details-link {
          color: #800020;
          text-decoration: none;
          font-weight: bold;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .dashboard-card .view-details-link:hover {
          text-decoration: underline;
        }

        .dashboard-card .icon-background {
          position: absolute;
          top: 15px;
          right: 15px;
          color: rgba(128, 0, 32, 0.1);
          pointer-events: none;
          transform: rotate(-15deg);
        }

        .dashboard-card .icon-background svg {
          width: 80px;
          height: 80px;
        }

        /* Sections */
        .dashboard-section {
          background: #fff;
          border-radius: 8px;
          padding: 25px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          margin-bottom: 30px;
        }

        .dashboard-section h3 {
          font-size: 1.2rem;
          margin-top: 0;
          margin-bottom: 20px;
          color: #333;
        }

        /* Form Styles */
        .upload-form {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group label {
          font-size: 0.9rem;
          font-weight: bold;
          color: #555;
          margin-bottom: 5px;
        }

        .form-group select, .form-group input[type="file"] {
          padding: 10px;
          border: 1px solid #e0e0e0;
          border-radius: 5px;
          font-size: 0.9rem;
          color: #333;
          background: #fff;
        }

        .upload-button {
          background-color: #800020;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 5px;
          font-weight: bold;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 5px;
          transition: background-color 0.3s ease, transform 0.2s ease;
        }

        .upload-button:hover {
          background-color: #600018;
          transform: translateY(-2px);
        }

        /* Table Styles */
        .dashboard-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.9rem;
        }

        .dashboard-table th, .dashboard-table td {
          padding: 12px 15px;
          text-align: left;
          border-bottom: 1px solid #eee;
        }

        .dashboard-table th {
          background-color: #f8f8f8;
          font-weight: bold;
          color: #555;
          text-transform: uppercase;
        }

        .dashboard-table .status-badge {
          padding: 5px 10px;
          border-radius: 4px;
          font-weight: bold;
          font-size: 0.8rem;
          display: inline-block;
        }

        .status-verified {
          background-color: #28a745;
          color: white;
        }

        .status-pending {
          background-color: #ffc107;
          color: #333;
        }

        .status-action {
          background-color: #dc3545;
          color: white;
        }

        /* Responsive Adjustments */
        @media (max-width: 1200px) {
          .dashboard-header {
            padding: 10px 20px;
          }
          .dashboard-nav-links {
            gap: 15px;
            margin-left: 15px;
          }
          .dashboard-main-content {
            padding: 20px;
          }
        }

        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            align-items: flex-start;
            padding: 10px 15px;
          }
          .dashboard-header-left, .dashboard-header-right {
            width: 100%;
            justify-content: space-between;
            margin-bottom: 10px;
          }
          .dashboard-logo-tagline {
            position: static;
            text-align: left;
            margin-right: 0;
            margin-bottom: 10px;
          }
          .dashboard-absa-logo-img {
            margin-left: 0;
          }
          .dashboard-nav-links {
            flex-wrap: wrap;
            justify-content: center;
            margin-left: 0;
            margin-top: 10px;
          }
          .dashboard-nav-links a {
            font-size: 13px;
            padding: 5px;
          }
          .dashboard-welcome-section {
            flex-direction: column;
            align-items: flex-start;
            text-align: left;
            padding: 20px;
          }
          .upload-form {
            grid-template-columns: 1fr;
          }
        }

        footer {
                    background-color: #1f2937;
                    color: #d1d5db;
                    padding: 2rem 1rem;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                }
                footer h4 {
                    font-size: 1.125rem;
                    font-weight: 600;
                    color: #ffffff;
                    margin-bottom: 0.75rem;
                }
                footer ul {
                    list-style: none;
                    padding: 0;
                }
                footer ul li {
                    margin-bottom: 0.5rem;
                }
                footer a {
                    color: #d1d5db;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                footer a:hover {
                    color: #ffffff;
                }
                footer .footer-content {
                    display: flex;
                    justify-content: space-around;
                    max-width: 1200px;
                    margin: 0 auto;
                    flex-wrap: wrap;
                }
                footer .footer-section {
                    flex: 1;
                    min-width: 200px;
                    margin: 0 1rem 1rem;
                }
                footer .border-t {
                    border-color: #4b5563;
                    margin-top: 1.5rem;
                    padding-top: 1rem;
                    text-align: center;
                    color: #9ca3af;
                }

                @media (max-width: 1024px) {
                    .login-header {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 10px 20px;
                    }
                    .login-header-right {
                        margin-top: 10px;
                        flex-wrap: wrap;
                        gap: 10px;
                    }
                    .login-nav-links {
                        display: none;
                    }
                    .mobile-menu-button {
                        display: block;
                    }
                    .mobile-menu.hidden {
                        display: none;
                    }
                    .mobile-menu {
                        display: block;
                        width: 100%;
                    }
                    .login-button-group {
                        margin-left: 0;
                    }
                    .hero-section {
                        padding: 3rem 1.5rem;
                    }
                    .hero-section h1 {
                        font-size: 2.5rem;
                    }
                    .hero-section p {
                        font-size: 1.125rem;
                    }
                    .benefits-section {
                        padding: 3rem 1.5rem;
                    }
                    .footer-content {
                        flex-direction: column;
                        align-items: center;
                    }
                    .footer-section {
                        margin-bottom: 1.5rem;
                    }
                }

                @media (max-width: 768px) {
                    .login-header {
                        padding: 10px 15px;
                    }
                    .header-logo-text {
                        display: none;
                    }
                    .hero-section h1 {
                        font-size: 2rem;
                    }
                    .hero-section p {
                        font-size: 1rem;
                    }
                    .hero-section .btn-container {
                        flex-direction: column;
                        gap: 1rem;
                    }
                    .benefits-section h2 {
                        font-size: 1.5rem;
                    }
                    .benefit-card {
                        padding: 1.25rem;
                    }
                }
      `}</style>

      {/* Header */}
      <header className="dashboard-header">
        <div className="dashboard-header-left">
          <div className="dashboard-logo-tagline">
            <span>Your</span>
            <span>Story</span>
            <span>Matters</span>
          </div>
          <div className="dashboard-absa-logo-img"></div>
        </div>
        <nav className="dashboard-nav-links">
          <a href="/dashboard">Dashboard</a>
          <a href="/view">Applications</a>
          <a href="/documents"className="active">Documents</a>
          <a href="/payments">Payments</a>
          <a href="/resources">Resources</a>
        </nav>
        <div className="dashboard-header-right">
          <button className="icon-btn">{BellIcon}</button>
          <div className="dashboard-user-info">
            {UserCircleIcon} Network Navigators
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main-content">
        {/* Welcome Section */}
        <section className="dashboard-welcome-section">
          <div>
            <h1>Documents Center</h1>
            <p>Manage and upload your required SME loan documents with ease.</p>
          </div>
        </section>

        {/* Summary Cards */}
        <section className="dashboard-summary-cards">
          <div className="dashboard-card">
            <h3>Total Uploaded</h3>
            <div className="main-value">15</div>
            <p className="sub-text">Documents received</p>
            <a href="#" className="view-details-link" onClick={() => handleScrollToSection('uploaded-documents-table')}>
              View all {ArrowRightIcon}
            </a>
            <div className="icon-background">{FileIcon}</div>
          </div>
          <div className="dashboard-card">
            <h3>Pending Verification</h3>
            <div className="main-value">3</div>
            <p className="sub-text">Awaiting verification</p>
            <a href="#" className="view-details-link" onClick={() => handleScrollToSection('uploaded-documents-table')}>
              See pending {ArrowRightIcon}
            </a>
            <div className="icon-background">{ClockIcon}</div>
          </div>
          <div className="dashboard-card">
            <h3>Action Required</h3>
            <div className="main-value">1</div>
            <p className="sub-text">Needs attention</p>
            <a href="#" className="view-details-link" onClick={() => handleScrollToSection('uploaded-documents-table')}>
              Review now {ArrowRightIcon}
            </a>
            <div className="icon-background">{ExclamationIcon}</div>
          </div>
        </section>

        {/* Upload Section */}
        <section className="dashboard-section" id="upload-document-section">
          <h3>Upload a Document</h3>
          <form className="upload-form" onSubmit={handleFormSubmit}>
            <div className="form-group">
              <label htmlFor="docType">Document Type</label>
              <select
                id="docType"
                value={selectedDocumentType}
                onChange={e => setSelectedDocumentType(e.target.value)}
                required
              >
                <option value="">Select type...</option>
                {documentTypes.map(dt => (
                  <option key={dt.value} value={dt.value}>{dt.label}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="fileUpload">Choose File</label>
              <input
                id="fileUpload"
                type="file"
                onChange={e => setSelectedFile(e.target.files[0])}
                required
              />
            </div>
            <button type="submit" className="upload-button">
              {UploadIcon} Upload
            </button>
          </form>
        </section>

        {/* Documents Table */}
        <section className="dashboard-section" id="uploaded-documents-table">
          <h3>Uploaded Documents</h3>
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>File Name</th>
                <th>Type</th>
                <th>Uploaded</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {documentsData.map((doc, idx) => (
                <tr key={idx}>
                  <td>{doc.name}</td>
                  <td>{doc.type}</td>
                  <td>{doc.uploadDate}</td>
                  <td><span className={`status-badge status-${doc.statusColor}`}>{doc.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Footer */}
            <footer>
                <div className="footer-content">
                    <div className="footer-section">
                        <h4>About ABSA</h4>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Media Centre</a></li>
                            <li><a href="#">Investor Relations</a></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Products</h4>
                        <ul>
                            <li><a href="#">Business Loans</a></li>
                            <li><a href="#">Banking Solutions</a></li>
                            <li><a href="#">Insurance</a></li>
                            <li><a href="#">Investments</a></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Support</h4>
                        <ul>
                            <li><a href="#">Help Centre</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Security Centre</a></li>
                            <li><a href="#">Report Fraud</a></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Legal</h4>
                        <ul>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms of Service</a></li>
                            <li><a href="#">POPI Act</a></li>
                            <li><a href="#">Disclaimers</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t mt-6 pt-4 text-center">
                    <p>© 2025 ABSA Bank. All rights reserved.</p>
                </div>
            </footer>
      </main>
    </div>
  );
};

export default DocumentsPage;