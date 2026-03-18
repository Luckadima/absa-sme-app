import React, { useState } from 'react';
import { Search, Plus, Eye, Check, X, Filter, RotateCcw, Bell, User, Network } from 'lucide-react'; // Importing icons from lucide-react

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

// Mock data for existing applications
const existingApplicationsData = [
  { id: 'APP-20250310-088', date: 'Mar 10, 2025', purpose: 'Working Capital', amount: 'R250,000', term: '36 months', status: 'Pending' },
  { id: 'APP-20250214-001', date: 'Feb 14, 2025', purpose: 'Business Expansion', amount: 'R500,000', term: '48 months', status: 'Approved' },
  { id: 'APP-20240807-042', date: 'Aug 07, 2024', purpose: 'Equipment Purchase', amount: 'R250,000', term: '36 months', status: 'Active' },
  { id: 'APP-20240425-033', date: 'Apr 25, 2024', purpose: 'Inventory Finance', amount: 'R150,000', term: '24 months', status: 'Completed' },
  { id: 'APP-20240318-022', date: 'Mar 18, 2024', purpose: 'Working Capital', amount: 'R300,000', term: '36 months', status: 'Rejected' },
];

// Mock data for new applications
const newApplicationsData = [
  { id: 'NEW-20250724-001', date: 'Jul 24, 2025', purpose: 'Startup Loan', amount: 'R100,000', term: '12 months', status: 'New' },
  { id: 'NEW-20250723-002', date: 'Jul 23, 2025', purpose: 'Vehicle Finance', amount: 'R450,000', term: '60 months', status: 'New' },
];

// Utility function to get status badge styling
const getStatusBadge = (status) => {
  let badgeClass = 'status-badge';

  switch (status.toLowerCase()) {
    case 'pending':
      badgeClass += ' status-pending';
      break;
    case 'approved':
      badgeClass += ' status-approved'; // Custom class for approved
      break;
    case 'active':
      badgeClass += ' status-active';
      break;
    case 'completed':
      badgeClass += ' status-completed'; // Custom class for completed
      break;
    case 'rejected':
      badgeClass += ' status-rejected'; // Custom class for rejected
      break;
    case 'new':
      badgeClass += ' status-new'; // Custom class for new
      break;
    default:
      badgeClass += ' status-default'; // Fallback for unknown status
      break;
  }

  return (
    <span className={badgeClass}>
      {status}
    </span>
  );
};

const AdminApplications = () => {
  const [existingApplications, setExistingApplications] = useState(existingApplicationsData);
  const [newApplications, setNewApplications] = useState(newApplicationsData);
  const [filterStatus, setFilterStatus] = useState('All Statuses');
  const [filterDateRange, setFilterDateRange] = useState('All Time');
  const [filterAmountRange, setFilterAmountRange] = useState('All Amounts');
  const [filterPurpose, setFilterPurpose] = useState('All Purposes');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeNav, setActiveNav] = useState('Applications'); // State to manage active navigation link

  // Function to handle viewing application details (placeholder)
  const handleViewDetails = (appId) => {
    console.log(`Viewing details for application: ${appId}`);
    // In a real application, this would open a modal or navigate to a detail page
  };

  // Function to handle approving a new application (placeholder)
  const handleApprove = (appId) => {
    console.log(`Approving new application: ${appId}`);
    // In a real application, this would update the status in the backend
    setNewApplications(newApplications.filter(app => app.id !== appId)); // Remove from new applications list
    // Optionally, add to existing applications with 'Approved' status
  };

  // Function to handle rejecting a new application (placeholder)
  const handleReject = (appId) => {
    console.log(`Rejecting new application: ${appId}`);
    // In a real application, this would update the status in the backend
    setNewApplications(newApplications.filter(app => app.id !== appId)); // Remove from new applications list
    // Optionally, add to existing applications with 'Rejected' status
  };

  // Function to apply filters (simplified for mock data)
  const applyFilters = () => {
    // In a real app, this would filter the actual data fetched from a backend
    console.log('Applying filters:', { filterStatus, filterDateRange, filterAmountRange, filterPurpose, searchTerm });
    // For this mock, we'll just re-render with current filter states.
    // A more complete implementation would filter the `existingApplicationsData` and `newApplicationsData`
    // based on the selected filters and search term.
  };

  // Function to reset filters
  const resetFilters = () => {
    setFilterStatus('All Statuses');
    setFilterDateRange('All Time');
    setFilterAmountRange('All Amounts');
    setFilterPurpose('All Purposes');
    setSearchTerm('');
    // Re-fetch or re-apply filters to show all data
    setExistingApplications(existingApplicationsData);
    setNewApplications(newApplicationsData);
  };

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

        /* Navbar Styles */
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
                    right: 829px;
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
            padding: 24px 32px; /* Adjusted padding for overall container */
            flex-grow: 1; /* Allows content to fill available space */
        }

        /* General Card/Section Styling */
        .dashboard-card-section {
            background: #fff;
            border-radius: 8px;
            padding: 25px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            margin-bottom: 24px; /* Consistent margin between sections */
        }

        /* Header/Banner Section (inside main content) */
        .applications-banner {
            background-color: #800020; /* Burgundy */
            color: white;
            padding: 25px 30px;
            border-radius: 8px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px; /* Consistent margin */
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .applications-banner h1 {
            font-size: 2rem;
            margin: 0;
            font-weight: bold;
        }
        .applications-banner p {
            font-size: 1rem;
            margin: 5px 0 0;
            color: #f0f0f0;
        }
        .add-application-btn {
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
            box-shadow: 0 2px 4px rgba(0,0,0,0.1); /* Added shadow for consistency */
        }
        .add-application-btn:hover {
            background-color: #f0f0f0;
            transform: translateY(-2px);
        }
        .add-application-btn svg {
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
            padding-right: 40px; /* Space for icon */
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
            gap: 8px; /* Space between buttons */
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
            flex: 1; /* Make buttons take equal width */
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
            background-color: #6a001a; /* Darker burgundy */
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
            min-width: 700px; /* Ensure table doesn't get too small on mobile */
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
            font-size: 0.75rem; /* Smaller font for headers */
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
        .dashboard-table .action-buttons .approve-icon { color: #28a745; } /* Green */
        .dashboard-table .action-buttons .reject-icon { color: #dc3545; } /* Red */

        /* Status Badge Styling */
        .status-badge {
            padding: 5px 10px;
            border-radius: 9999px; /* Fully rounded */
            font-weight: 600;
            font-size: 0.75rem; /* Smaller font for badges */
            display: inline-block;
            white-space: nowrap;
        }
        .status-pending { background-color: #fff3cd; color: #856404; } /* Yellow-ish */
        .status-approved { background-color: #d4edda; color: #155724; } /* Green-ish */
        .status-active { background-color: #d1ecf1; color: #0c5460; } /* Blue-ish */
        .status-completed { background-color: #e2d9f3; color: #4f2f7f; } /* Purple-ish */
        .status-rejected { background-color: #f8d7da; color: #721c24; } /* Red-ish */
        .status-new { background-color: #e6e6fa; color: #4b0082; } /* Indigo-ish */
        .status-default { background-color: #e2e3e5; color: #383d41; } /* Grey-ish */

        /* Pagination Styling */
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
            z-index: 10; /* Bring to front */
        }
        .pagination-nav .active-page:hover {
            background-color: #6a001a; /* Darker burgundy */
            color: white;
        }

        /* Responsive Adjustments */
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
                justify-content: flex-end; /* Align right on smaller screens */
                margin-top: 10px;
            }
            .dashboard-main-content {
                padding: 16px;
            }
            .applications-banner {
                flex-direction: column;
                align-items: flex-start;
                padding: 20px;
            }
            .add-application-btn {
                margin-top: 15px;
                width: 100%;
                justify-content: center;
            }
            .filter-section .grid {
                grid-template-columns: 1fr; /* Stack filters on smaller screens */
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
            .applications-banner h1 {
                font-size: 1.75rem;
            }
            .applications-banner p {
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
          {/* Using a placeholder for the ABSA logo */}
          <div className="dashboard-absa-logo-img" role="img" aria-label="ABSA Logo"></div>
          <nav className="dashboard-nav-links">
            <a href="/adminDashboard" className={activeNav === 'Dashboard' ? 'active' : ''} onClick={() => setActiveNav('Dashboard')}>Dashboard</a>
            <a href="#" className={activeNav === 'Applications' ? 'active' : ''} onClick={() => setActiveNav('Applications')}>Applications</a>
            <a href="adminDocuments" className={activeNav === 'Documents' ? 'active' : ''} onClick={() => setActiveNav('Documents')}>Documents</a>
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
        {/* Header Section (now the main banner) */}
        <div className="applications-banner">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">Loan Applications (Admin)</h1>
              <p className="text-gray-200">Manage and track all SME loan applications.</p>
            </div>
          </div>
        </div>

        {/* Filter Applications Section */}
        <div className="dashboard-card-section filter-section">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Filter Applications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Status Filter */}
            <div>
              <label htmlFor="statusFilter">Status</label>
              <select
                id="statusFilter"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option>All Statuses</option>
                <option>New</option>
                <option>Pending</option>
                <option>Approved</option>
                <option>Active</option>
                <option>Completed</option>
                <option>Rejected</option>
              </select>
            </div>

            {/* Date Range Filter */}
            <div>
              <label htmlFor="dateRangeFilter">Date Range</label>
              <select
                id="dateRangeFilter"
                value={filterDateRange}
                onChange={(e) => setFilterDateRange(e.target.value)}
              >
                <option>All Time</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Year</option>
              </select>
            </div>

            {/* Amount Range Filter */}
            <div>
              <label htmlFor="amountRangeFilter">Amount Range</label>
              <select
                id="amountRangeFilter"
                value={filterAmountRange}
                onChange={(e) => setFilterAmountRange(e.target.value)}
              >
                <option>All Amounts</option>
                <option>R0 - R100,000</option>
                <option>R100,001 - R500,000</option>
                <option>R500,001+</option>
              </select>
            </div>

            {/* Purpose Filter */}
            <div>
              <label htmlFor="purposeFilter">Purpose</label>
              <select
                id="purposeFilter"
                value={filterPurpose}
                onChange={(e) => setFilterPurpose(e.target.value)}
              >
                <option>All Purposes</option>
                <option>Working Capital</option>
                <option>Business Expansion</option>
                <option>Equipment Purchase</option>
                <option>Inventory Finance</option>
                <option>Startup Loan</option>
                <option>Vehicle Finance</option>
              </select>
            </div>
          </div>

          {/* Search and Action Buttons */}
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

        {/* New Applications Section */}
        <div className="dashboard-card-section dashboard-table-section">
          <h2>New Applications</h2>
          {newApplications.length > 0 ? (
            <div className="dashboard-table-container">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Application ID</th>
                    <th>Date</th>
                    <th>Purpose</th>
                    <th>Amount</th>
                    <th>Term</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {newApplications.map((app) => (
                    <tr key={app.id}>
                      <td>{app.id}</td>
                      <td>{app.date}</td>
                      <td>{app.purpose}</td>
                      <td>{app.amount}</td>
                      <td>{app.term}</td>
                      <td>{getStatusBadge(app.status)}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() => handleViewDetails(app.id)}
                            title="View Details"
                          >
                            <Eye size={18} className="view-icon" />
                          </button>
                          <button
                            onClick={() => handleApprove(app.id)}
                            title="Approve"
                          >
                            <Check size={18} className="approve-icon" />
                          </button>
                          <button
                            onClick={() => handleReject(app.id)}
                            title="Reject"
                          >
                            <X size={18} className="reject-icon" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No new applications to review.</p>
          )}
        </div>

        {/* Existing Applications Section */}
        <div className="dashboard-card-section dashboard-table-section">
          <h2>Existing Applications</h2>
          {existingApplications.length > 0 ? (
            <div className="dashboard-table-container">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Application ID</th>
                    <th>Date</th>
                    <th>Purpose</th>
                    <th>Amount</th>
                    <th>Term</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {existingApplications.map((app) => (
                    <tr key={app.id}>
                      <td>{app.id}</td>
                      <td>{app.date}</td>
                      <td>{app.purpose}</td>
                      <td>{app.amount}</td>
                      <td>{app.term}</td>
                      <td>{getStatusBadge(app.status)}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() => handleViewDetails(app.id)}
                            title="View Details"
                          >
                            <Eye size={18} className="view-icon" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No existing applications found.</p>
          )}

          {/* Pagination */}
          <div className="pagination-container">
            <nav className="pagination-nav" aria-label="Pagination">
              <button>
                Previous
              </button>
              <button
                aria-current="page"
                className="active-page"
              >
                1
              </button>
              <button>
                Next
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminApplications;
