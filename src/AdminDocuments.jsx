import React, { useState } from 'react';
import { Search, Upload, Eye, CheckCircle, XCircle, Download, Bell, User, Network, RotateCcw, Filter } from 'lucide-react';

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

const customerDocumentsData = [
  { id: 'DOC-20250315-001', customer: 'John Doe', fileName: 'Financial_Statements_2024_Final.pdf', type: 'Financial Statements', uploadedDate: '2025-03-15', status: 'Verified' },
  { id: 'DOC-20250310-002', customer: 'Jane Smith', fileName: 'Bank_Statement_Feb_2025.pdf', type: 'Bank Statement', uploadedDate: '2025-03-10', status: 'Pending' },
  { id: 'DOC-20250305-003', customer: 'John Doe', fileName: 'CIPC_Reg_Cert.pdf', type: 'Business Registration', uploadedDate: '2025-03-05', status: 'Verified' },
  { id: 'DOC-20250301-004', customer: 'Jane Smith', fileName: 'Director_ID_Copy_Obscured.jpg', type: 'Director ID', uploadedDate: '2025-03-01', status: 'Action Required' },
  { id: 'DOC-20250228-005', customer: 'Alice Brown', fileName: 'Business_Plan_Q1_2025.docx', type: 'Business Plan', uploadedDate: '2025-02-28', status: 'Pending' },
];

const getStatusBadge = (status) => {
  let badgeClass = 'status-badge';

  switch (status.toLowerCase()) {
    case 'verified':
      badgeClass += ' status-approved';
      break;
    case 'pending':
      badgeClass += ' status-pending';
      break;
    case 'action required':
      badgeClass += ' status-rejected';
      break;
    default:
      badgeClass += ' status-default';
      break;
  }

  return (
    <span className={badgeClass}>
      {status}
    </span>
  );
};

const AdminDocuments = () => {
  const [documents, setDocuments] = useState(customerDocumentsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCustomer, setFilterCustomer] = useState('All Customers');
  const [filterType, setFilterType] = useState('All Types');
  const [filterStatus, setFilterStatus] = useState('All Statuses');
  const [activeNav, setActiveNav] = useState('Documents'); // Set active nav link

  // Function to handle viewing document details (placeholder)
  const handleViewDocument = (docId) => {
    console.log(`Viewing document: ${docId}`);
    // In a real application, this would open a modal with the document or navigate to a viewer
  };

  // Function to handle downloading a document (placeholder)
  const handleDownloadDocument = (docId) => {
    console.log(`Downloading document: ${docId}`);
    // In a real application, this would trigger a file download
  };

  // Function to handle verifying a document (placeholder)
  const handleVerifyDocument = (docId) => {
    console.log(`Verifying document: ${docId}`);
    // In a real application, this would update the document status in the backend
    setDocuments(documents.map(doc =>
      doc.id === docId ? { ...doc, status: 'Verified' } : doc
    ));
  };

  // Function to handle marking action required (placeholder)
  const handleActionRequired = (docId) => {
    console.log(`Marking document as 'Action Required': ${docId}`);
    // In a real application, this would update the document status in the backend
    setDocuments(documents.map(doc =>
      doc.id === docId ? { ...doc, status: 'Action Required' } : doc
    ));
  };

  // Function to apply filters (simplified for mock data)
  const applyFilters = () => {
    console.log('Applying filters:', { searchTerm, filterCustomer, filterType, filterStatus });
    // In a real app, this would filter the actual data fetched from a backend
    // For this mock, we'll just re-render with current filter states.
  };

  // Function to reset filters
  const resetFilters = () => {
    setSearchTerm('');
    setFilterCustomer('All Customers');
    setFilterType('All Types');
    setFilterStatus('All Statuses');
    setDocuments(customerDocumentsData); // Reset to original mock data
  };

  // Get unique customers and document types for filter dropdowns
  const uniqueCustomers = [...new Set(customerDocumentsData.map(doc => doc.customer))];
  const uniqueTypes = [...new Set(customerDocumentsData.map(doc => doc.type))];


  return (
    <div className="dashboard-container">
      <style>{`
        .dashboard-container {
            font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
            background-color: #f2f2f2; /* Light grey background */
            color: #333;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }

        /* Navbar Styles - Reused from AdminApplications */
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
        }

        .dashboard-logo-tagline {
                    display: flex;
                    flex-direction: column;
                    font-weight: bold;
                    font-size: 10px;
                    line-height: 1.1;
                    color: #4a4a4a;
                    position: absolute;
                    right: 1435px;
                    white-space: nowrap;
                    transform: rotate(0deg);
                    transform-origin: bottom right; 
                    text-align: right; /* Add this line to align text to the right */
                }

                .dashboard-absa-logo-img {
                    height: 35px;
                    width: 80px;
                    background-image: url('/absa-logo.jpeg');
                    background-size: contain;
                    background-repeat: no-repeat;
                    background-position: center;
                    margin-left: 10px; /* Space from tagline */
                }

        .dashboard-nav-links {
                    display: flex;
                    align-items: center;
                    gap: 25px;
                    margin-left: 350px;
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
                    color: #800020; /* Burgundy */
                    border-bottom: 2px solid #800020; /* Burgundy */
                }

        .dashboard-header-right {
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }
                .dashboard-header-right .icon-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 5px;
                    display: flex;
                    align-items: center;
                    color: #555;
                    transition: color 0.3s ease;
                }
                .dashboard-header-right .icon-btn:hover {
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
                    color: #800020; /* Burgundy */
                }

        /* Main Content Area */
        .dashboard-main-content {
            padding: 24px 32px;
            flex-grow: 1;
        }

        /* General Card/Section Styling */
        .dashboard-card-section {
            background: #fff;
            border-radius: 8px;
            padding: 25px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            margin-bottom: 24px;
        }

        /* Header/Banner Section */
        .documents-banner {
            background-color: #800020; /* Burgundy */
            color: white;
            padding: 25px 30px;
            border-radius: 8px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .documents-banner h1 {
            font-size: 2rem;
            margin: 0;
            font-weight: bold;
        }
        .documents-banner p {
            font-size: 1rem;
            margin: 5px 0 0;
            color: #f0f0f0;
        }
        .upload-document-btn {
            background-color: white;
            color: #800020;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            font-weight: bold;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 5px;
            transition: background-color 0.3s ease, transform 0.2s ease;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .upload-document-btn:hover {
            background-color: #f0f0f0;
            transform: translateY(-2px);
        }
        .upload-document-btn svg {
            color: #800020;
        }

        /* Filter Section */
        .filter-section h2 {
            font-size: 1.2rem;
            font-weight: 600;
            color: #333;
            margin-bottom: 16px;
        }
        .filter-section label {
            font-size: 0.875rem;
            font-weight: 500;
            color: #4a4a4a;
            margin-bottom: 4px;
            display: block;
        }
        .filter-section select,
        .filter-section input[type="text"] {
            width: 100%;
            padding: 8px 12px;
            padding-right: 40px;
            border: 1px solid #ccc;
            border-radius: 4px;
            font-size: 0.9375rem;
            box-shadow: inset 0 1px 2px rgba(0,0,0,0.05);
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .filter-section select:focus,
        .filter-section input[type="text"]:focus {
            outline: none;
            border-color: #800020;
            box-shadow: 0 0 0 2px rgba(128, 0, 32, 0.2);
        }
        .filter-section .search-icon {
            position: absolute;
            right: 12px;
            top: 50%;
            transform: translateY(-50%);
            color: #888;
        }
        .filter-buttons {
            display: flex;
            gap: 8px;
            margin-top: 16px;
        }
        .filter-buttons button {
            padding: 10px 16px;
            border-radius: 5px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            transition: background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            flex: 1;
        }
        .filter-buttons .reset-btn {
            background-color: #e0e0e0;
            color: #555;
        }
        .filter-buttons .reset-btn:hover {
            background-color: #d0d0d0;
        }
        .filter-buttons .apply-btn {
            background-color: #800020;
            color: white;
        }
        .filter-buttons .apply-btn:hover {
            background-color: #6a001a;
        }

        /* Table Styling */
        .dashboard-table-section h2 {
            font-size: 1.2rem;
            font-weight: 600;
            color: #333;
            margin-bottom: 16px;
        }
        .dashboard-table-container {
            overflow-x: auto;
        }
        .dashboard-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.9rem;
            min-width: 700px;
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
            font-size: 0.75rem;
        }
        .dashboard-table tbody tr:last-child td {
            border-bottom: none;
        }
        .dashboard-table .action-buttons {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .dashboard-table .action-buttons button {
            background: none;
            border: none;
            cursor: pointer;
            padding: 4px;
            border-radius: 4px;
            transition: background-color 0.2s ease;
        }
        .dashboard-table .action-buttons button:hover {
            background-color: rgba(0,0,0,0.05);
        }
        .dashboard-table .action-buttons .view-icon { color: #666; }
        .dashboard-table .action-buttons .download-icon { color: #007bff; } /* Blue for download */
        .dashboard-table .action-buttons .verify-icon { color: #28a745; } /* Green for verify */
        .dashboard-table .action-buttons .action-required-icon { color: #dc3545; } /* Red for action required */

        /* Status Badge Styling - Reused from AdminApplications */
        .status-badge {
            padding: 5px 10px;
            border-radius: 9999px;
            font-weight: 600;
            font-size: 0.75rem;
            display: inline-block;
            white-space: nowrap;
        }
        .status-pending { background-color: #fff3cd; color: #856404; }
        .status-approved { background-color: #d4edda; color: #155724; } /* Used for 'Verified' */
        .status-rejected { background-color: #f8d7da; color: #721c24; } /* Used for 'Action Required' */
        .status-default { background-color: #e2e3e5; color: #383d41; }

        /* Pagination Styling - Reused from AdminApplications */
        .pagination-container {
            display: flex;
            justify-content: flex-end;
            margin-top: 16px;
        }
        .pagination-nav {
            display: inline-flex;
            border-radius: 6px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .pagination-nav button {
            padding: 8px 12px;
            border: 1px solid #ddd;
            background-color: #fff;
            color: #555;
            font-size: 0.875rem;
            font-weight: 500;
            cursor: pointer;
            transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .pagination-nav button:first-child {
            border-top-left-radius: 6px;
            border-bottom-left-radius: 6px;
        }
        .pagination-nav button:last-child {
            border-top-right-radius: 6px;
            border-bottom-right-radius: 6px;
        }
        .pagination-nav button:not(:last-child) {
            border-right: none;
        }
        .pagination-nav button:hover {
            background-color: #f0f0f0;
            color: #333;
        }
        .pagination-nav .active-page {
            background-color: #800020; /* Burgundy */
            border-color: #800020;
            color: white;
            z-index: 10;
        }
        .pagination-nav .active-page:hover {
            background-color: #6a001a;
            color: white;
        }

        /* Responsive Adjustments - Reused and adapted from AdminApplications */
        @media (max-width: 1024px) {
            .dashboard-header {
                flex-direction: column;
                align-items: flex-start;
                padding: 10px 20px;
            }
            .dashboard-header-left {
                width: 100%;
                justify-content: space-between;
                margin-bottom: 10px;
            }
            .dashboard-logo-tagline {
                position: static;
                text-align: left;
                margin-right: 0;
                margin-bottom: 10px;
                transform: none;
            }
            .dashboard-absa-logo-img {
                margin-left: 0;
            }
            .dashboard-nav-links {
                flex-wrap: wrap;
                justify-content: center;
                margin-left: 0;
                margin-top: 10px;
                width: 100%;
            }
            .dashboard-nav-links a {
                font-size: 13px;
                padding: 5px;
            }
            .dashboard-header-right {
                width: 100%;
                justify-content: flex-end;
                margin-top: 10px;
            }
            .dashboard-main-content {
                padding: 16px;
            }
            .documents-banner {
                flex-direction: column;
                align-items: flex-start;
                padding: 20px;
            }
            .upload-document-btn {
                margin-top: 15px;
                width: 100%;
                justify-content: center;
            }
            .filter-section .grid {
                grid-template-columns: 1fr;
            }
            .filter-buttons {
                flex-direction: column;
                gap: 12px;
            }
            .filter-buttons button {
                width: 100%;
            }
        }

        @media (max-width: 768px) {
            .dashboard-header {
                padding: 10px 15px;
            }
            .documents-banner h1 {
                font-size: 1.75rem;
            }
            .documents-banner p {
                font-size: 0.9rem;
            }
            .dashboard-card-section {
                padding: 18px;
            }
            .dashboard-table th, .dashboard-table td {
                padding: 10px 12px;
                font-size: 0.8rem;
            }
            .status-badge {
                font-size: 0.65rem;
                padding: 4px 8px;
            }
        }
      `}</style>

      {/* Navbar Section */}
      <div className="dashboard-header">
        <div className="dashboard-header-left">
          <div className="dashboard-logo-tagline">
            <span>Your</span>
            <span>Story</span>
            <span>Matters</span>
          </div>
          <div className="dashboard-absa-logo-img" role="img" aria-label="ABSA Logo"></div>
          <nav className="dashboard-nav-links">
            <a href="/adminDashboard" className={activeNav === 'Dashboard' ? 'active' : ''} onClick={() => setActiveNav('Dashboard')}>Dashboard</a>
            <a href="/adminApplications" className={activeNav === 'Applications' ? 'active' : ''} onClick={() => setActiveNav('Applications')}>Applications</a>
            <a href="#" className={activeNav === 'Documents' ? 'active' : ''} onClick={() => setActiveNav('Documents')}>Documents</a>
            <a href="/manageAccounts" className={activeNav === 'Payments' ? 'active' : ''} onClick={() => setActiveNav('Payments')}>Manage Applications</a>
          </nav>
        </div>
        <div className="dashboard-header-right">
                    <button className="icon-btn">{BellIcon}</button>
                    <div className="dashboard-user-info">
                        {UserCircleIcon} Admin
                    </div>
                </div>
      </div>

      {/* Main Content Area */}
      <div className="dashboard-main-content">
        <div className="documents-banner">
          <div>
            <h1>Documents Center (Admin)</h1>
            <p>Manage and review customer documents.</p>
          </div>
        </div>

        <div className="dashboard-card-section filter-section">
          <h2>Filter Documents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label htmlFor="customerFilter">Customer</label>
              <select
                id="customerFilter"
                value={filterCustomer}
                onChange={(e) => setFilterCustomer(e.target.value)}
              >
                <option>All Customers</option>
                {uniqueCustomers.map(customer => (
                  <option key={customer}>{customer}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="typeFilter">Document Type</label>
              <select
                id="typeFilter"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option>All Types</option>
                {uniqueTypes.map(type => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="statusFilter">Status</label>
              <select
                id="statusFilter"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option>All Statuses</option>
                <option>Verified</option>
                <option>Pending</option>
                <option>Action Required</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex space-x-2 w-full sm:w-auto filter-buttons">
              <button
                onClick={resetFilters}
                className="reset-btn"
              >
                <RotateCcw size={18} />
                <span>Reset Filters</span>
              </button>
              <button
                onClick={applyFilters}
                className="apply-btn"
              >
                <Filter size={18} />
                <span>Apply Filters</span>
              </button>
            </div>
          </div>
        </div>

        <div className="dashboard-card-section dashboard-table-section">
          <h2>Uploaded Documents</h2>
          {documents.length > 0 ? (
            <div className="dashboard-table-container">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>File Name</th>
                    <th>Type</th>
                    <th>Uploaded Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((doc) => (
                    <tr key={doc.id}>
                      <td>{doc.customer}</td>
                      <td>{doc.fileName}</td>
                      <td>{doc.type}</td>
                      <td>{doc.uploadedDate}</td>
                      <td>{getStatusBadge(doc.status)}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() => handleViewDocument(doc.id)}
                            title="View Document"
                          >
                            <Eye size={18} className="view-icon" />
                          </button>
                          <button
                            onClick={() => handleDownloadDocument(doc.id)}
                            title="Download Document"
                          >
                            <Download size={18} className="download-icon" />
                          </button>
                          {doc.status !== 'Verified' && (
                            <button
                              onClick={() => handleVerifyDocument(doc.id)}
                              title="Mark as Verified"
                            >
                              <CheckCircle size={18} className="verify-icon" />
                            </button>
                          )}
                          {doc.status !== 'Action Required' && (
                            <button
                              onClick={() => handleActionRequired(doc.id)}
                              title="Mark as Action Required"
                            >
                              <XCircle size={18} className="action-required-icon" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No documents found.</p>
          )}

          <div className="pagination-container">
            <nav className="pagination-nav" aria-label="Pagination">
              <button>Previous</button>
              <button aria-current="page" className="active-page">1</button>
              <button>Next</button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDocuments;