import React, { useState } from 'react';
import { Search, Plus, Eye, Edit, Ban, Check, FileText, Download, Bell, User, Network, RotateCcw, Filter } from 'lucide-react'; // Importing icons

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

// Mock data for customer accounts
const customerAccountsData = [
  { id: 'ACC-20230101-001', customerName: 'John Doe Enterprises', status: 'Active', dateOpened: '2023-01-01', lastActivity: '2025-07-20', accountType: 'SME', associatedLoans: 3 },
  { id: 'ACC-20230315-002', customerName: 'Jane Smith Consulting', status: 'Pending Verification', dateOpened: '2023-03-15', lastActivity: '2025-07-24', accountType: 'SME', associatedLoans: 0 },
  { id: 'ACC-20230620-003', customerName: 'Alpha Tech Solutions', status: 'Active', dateOpened: '2023-06-20', lastActivity: '2025-07-18', accountType: 'Corporate', associatedLoans: 5 },
  { id: 'ACC-20240210-004', customerName: 'Beta Innovations', status: 'Suspended', dateOpened: '2024-02-10', lastActivity: '2025-07-01', accountType: 'SME', associatedLoans: 1 },
  { id: 'ACC-20240505-005', customerName: 'Gamma Logistics', status: 'Active', dateOpened: '2024-05-05', lastActivity: '2025-07-25', accountType: 'SME', associatedLoans: 2 },
  { id: 'ACC-20240712-006', customerName: 'Delta Marketing', status: 'Closed', dateOpened: '2024-07-12', lastActivity: '2025-06-30', accountType: 'Individual', associatedLoans: 0 },
];

// Utility function to get status badge styling
const getStatusBadge = (status) => {
  let badgeClass = 'status-badge';

  switch (status.toLowerCase()) {
    case 'active':
      badgeClass += ' status-approved'; // Green
      break;
    case 'pending verification':
      badgeClass += ' status-pending'; // Yellow
      break;
    case 'suspended':
      badgeClass += ' status-rejected'; // Red
      break;
    case 'closed':
      badgeClass += ' status-default'; // Grey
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

const ManageAccounts = () => {
  const [accounts, setAccounts] = useState(customerAccountsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All Statuses');
  const [filterAccountType, setFilterAccountType] = useState('All Types');
  const [activeNav, setActiveNav] = useState('Manage Accounts'); // Set active nav link

  // Function to handle viewing account details (placeholder)
  const handleViewDetails = (accountId) => {
    console.log(`Viewing details for account: ${accountId}`);
    // In a real application, this would open a modal or navigate to a detail page
  };

  // Function to handle editing an account (placeholder)
  const handleEditAccount = (accountId) => {
    console.log(`Editing account: ${accountId}`);
    // In a real application, this would open an edit form
  };

  // Function to handle suspending/activating an account (placeholder)
  const handleToggleAccountStatus = (accountId, currentStatus) => {
    console.log(`Toggling status for account: ${accountId} from ${currentStatus}`);
    setAccounts(accounts.map(account =>
      account.id === accountId
        ? { ...account, status: currentStatus === 'Active' ? 'Suspended' : 'Active' }
        : account
    ));
  };

  // Function to apply filters (simplified for mock data)
  const applyFilters = () => {
    console.log('Applying filters:', { searchTerm, filterStatus, filterAccountType });
    // In a real app, this would filter the actual data fetched from a backend
    // For this mock, we'll just re-render with current filter states.
  };

  // Function to reset filters
  const resetFilters = () => {
    setSearchTerm('');
    setFilterStatus('All Statuses');
    setFilterAccountType('All Types');
    setAccounts(customerAccountsData); // Reset to original mock data
  };

  // Get unique account types for filter dropdowns
  const uniqueAccountTypes = [...new Set(customerAccountsData.map(account => account.accountType))];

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
        .accounts-banner {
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
        .accounts-banner h1 {
            font-size: 2rem;
            margin: 0;
            font-weight: bold;
        }
        .accounts-banner p {
            font-size: 1rem;
            margin: 5px 0 0;
            color: #f0f0f0;
        }
        .add-account-btn {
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
        .add-account-btn:hover {
            background-color: #f0f0f0;
            transform: translateY(-2px);
        }
        .add-account-btn svg {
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
            flex-shrink: 0;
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
        .dashboard-table .action-buttons .edit-icon { color: #007bff; } /* Blue for edit */
        .dashboard-table .action-buttons .toggle-status-icon { color: #ffc107; } /* Orange for toggle */
        .dashboard-table .action-buttons .activate-icon { color: #28a745; } /* Green for activate */
        .dashboard-table .action-buttons .suspend-icon { color: #dc3545; } /* Red for suspend */


        /* Status Badge Styling */
        .status-badge {
            padding: 5px 10px;
            border-radius: 9999px;
            font-weight: 600;
            font-size: 0.75rem;
            display: inline-block;
            white-space: nowrap;
        }
        .status-pending { background-color: #fff3cd; color: #856404; }
        .status-approved { background-color: #d4edda; color: #155724; }
        .status-rejected { background-color: #f8d7da; color: #721c24; }
        .status-default { background-color: #e2e3e5; color: #383d41; }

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
            z-index: 10;
        }
        .pagination-nav .active-page:hover {
            background-color: #6a001a;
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
                justify-content: flex-end;
                margin-top: 10px;
            }
            .dashboard-main-content {
                padding: 16px;
            }
            .accounts-banner {
                flex-direction: column;
                align-items: flex-start;
                padding: 20px;
            }
            .add-account-btn {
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
            .accounts-banner h1 {
                font-size: 1.75rem;
            }
            .accounts-banner p {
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
            <a href="/adminDocuments" className={activeNav === 'Documents' ? 'active' : ''} onClick={() => setActiveNav('Documents')}>Documents</a>
            <a href="#" className={activeNav === 'Manage Accounts' ? 'active' : ''} onClick={() => setActiveNav('Manage Accounts')}>Manage Accounts</a>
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
        {/* Header Section (Banner) */}
        <div className="accounts-banner">
          <div>
            <h1>Manage Customer Accounts</h1>
            <p>View and manage all customer accounts.</p>
          </div>
        </div>

        {/* Filter Accounts Section */}
        <div className="dashboard-card-section filter-section">
          <h2>Filter Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Account Status Filter */}
            <div>
              <label htmlFor="statusFilter">Account Status</label>
              <select
                id="statusFilter"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option>All Statuses</option>
                <option>Active</option>
                <option>Pending Verification</option>
                <option>Suspended</option>
                <option>Closed</option>
              </select>
            </div>

            {/* Account Type Filter */}
            <div>
              <label htmlFor="accountTypeFilter">Account Type</label>
              <select
                id="accountTypeFilter"
                value={filterAccountType}
                onChange={(e) => setFilterAccountType(e.target.value)}
              >
                <option>All Types</option>
                {uniqueAccountTypes.map(type => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Action Buttons */}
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

        {/* Customer Accounts Table */}
        <div className="dashboard-card-section dashboard-table-section">
          <h2>Customer Accounts</h2>
          {accounts.length > 0 ? (
            <div className="dashboard-table-container">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Account ID</th>
                    <th>Customer Name</th>
                    <th>Account Type</th>
                    <th>Date Opened</th>
                    <th>Last Activity</th>
                    <th>Associated Loans</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {accounts.map((account) => (
                    <tr key={account.id}>
                      <td>{account.id}</td>
                      <td>{account.customerName}</td>
                      <td>{account.accountType}</td>
                      <td>{account.dateOpened}</td>
                      <td>{account.lastActivity}</td>
                      <td>{account.associatedLoans}</td>
                      <td>{getStatusBadge(account.status)}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() => handleViewDetails(account.id)}
                            title="View Details"
                          >
                            <Eye size={18} className="view-icon" />
                          </button>
                          <button
                            onClick={() => handleEditAccount(account.id)}
                            title="Edit Account"
                          >
                            <Edit size={18} className="edit-icon" />
                          </button>
                          <button
                            onClick={() => handleToggleAccountStatus(account.id, account.status)}
                            title={account.status === 'Active' ? 'Suspend Account' : 'Activate Account'}
                          >
                            {account.status === 'Active' ? (
                              <Ban size={18} className="suspend-icon" />
                            ) : (
                              <Check size={18} className="activate-icon" />
                            )}
                          </button>
                          {/* Potentially add a link to view associated documents or loans directly */}
                          <button
                            onClick={() => console.log(`View documents for ${account.id}`)}
                            title="View Documents"
                          >
                            <FileText size={18} className="view-icon" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No customer accounts found.</p>
          )}

          {/* Pagination */}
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

export default ManageAccounts;
