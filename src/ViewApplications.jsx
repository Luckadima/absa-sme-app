import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// --- SVG Icons (reused from Dashboard/ApplicationPage for consistency) ---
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

const PlusIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
);

const SearchIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const EyeIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
    </svg>
);

const XCircleIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="15" y1="9" x2="9" y2="15"></line>
        <line x1="9" y1="9" x2="15" y2="15"></line>
    </svg>
);

const FilePlusIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="12" y1="18" x2="12" y2="12"></line>
        <line x1="9" y1="15" x2="15" y2="15"></line>
    </svg>
);


export default function ViewApplicationsPage() {
    const navigate = useNavigate();

    // Dummy data for applications table
    const applications = [
        { id: 'APP-20250310-089', date: 'Mar 10, 2025', purpose: 'Working Capital', amount: 'R250,000', term: '36 months', status: 'Pending', action: 'X' },
        { id: 'APP-20250214-001', date: 'Feb 14, 2025', purpose: 'Business Expansion', amount: 'R500,000', term: '48 months', status: 'Approved', action: 'View' },
        { id: 'APP-20240807-042', date: 'Aug 07, 2024', purpose: 'Equipment Purchase', amount: 'R250,000', term: '36 months', status: 'Active', action: 'View' },
        { id: 'APP-20240425-033', date: 'Apr 25, 2024', purpose: 'Inventory Finance', amount: 'R150,000', term: '24 months', status: 'Completed', action: 'View' },
        { id: 'APP-20240318-022', date: 'Mar 18, 2024', purpose: 'Working Capital', amount: 'R300,000', term: '36 months', status: 'Rejected', action: '+' },
    ];

    const handleNewApplicationClick = () => {
        navigate('/application'); // Redirect to the New Application page
    };


    return (
        <div className="view-applications-container">
            <style>{`
                .view-applications-container {
                    font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
                    background-color: #f2f2f2; /* Light grey background */
                    color: #333;
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                }

                /* Header Styles (reused from Dashboard/ApplicationPage) */
                .app-header {
                    background: #fff;
                    padding: 10px 40px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                    border-bottom: 1px solid #e0e0e0;
                }

                .app-header-left {
                    display: flex;
                    align-items: center;
                }

                .app-logo-tagline {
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

                .app-absa-logo-img {
                    height: 35px;
                    width: 80px;
                    background-image: url('/absa-logo.jpeg');
                    background-size: contain;
                    background-repeat: no-repeat;
                    background-position: center;
                    margin-left: 10px; /* Space from tagline */
                }

                .app-nav-links {
                    display: flex;
                    align-items: center;
                    gap: 25px;
                    margin-left: 30px;
                }
                .app-nav-links a {
                    text-decoration: none;
                    color: #555;
                    font-size: 14px;
                    font-weight: 500;
                    padding: 5px 0;
                    transition: color 0.3s ease, border-bottom-color 0.3s ease;
                }
                .app-nav-links a:hover, .app-nav-links a.active {
                    color: #800020; /* Burgundy */
                    border-bottom: 2px solid #800020; /* Burgundy */
                }

                .app-header-right {
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }
                .app-header-right .icon-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 5px;
                    display: flex;
                    align-items: center;
                    color: #555;
                    transition: color 0.3s ease;
                }
                .app-header-right .icon-btn:hover {
                    color: #800020;
                }
                .app-user-info {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-size: 14px;
                    font-weight: bold;
                    color: #333;
                }
                .app-user-info svg {
                    color: #800020; /* Burgundy */
                }
                .app-back-to-home {
                    color: #800020;
                    text-decoration: none;
                    font-size: 13px;
                    font-weight: bold;
                    margin-left: 15px;
                }
                .app-back-to-home:hover {
                    text-decoration: underline;
                }

                /* New: Main content wrapper for consistent horizontal padding */
                .view-applications-main-content {
                    padding: 30px 40px; /* Consistent padding with dashboard */
                    flex-grow: 1;
                }

                /* Loan Applications Banner */
                .loan-applications-banner {
                    background-color: #800020; /* Burgundy */
                    color: white;
                    padding: 25px 30px; /* Adjusted padding */
                    border-radius: 8px; /* Added border-radius for consistency */
                    margin-bottom: 30px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .loan-applications-banner h1 {
                    font-size: 2rem;
                    margin: 0;
                    font-weight: bold;
                }
                .loan-applications-banner p {
                    font-size: 1rem;
                    margin: 5px 0 0;
                    color: #f0f0f0;
                }
                .loan-applications-banner .new-application-btn {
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
                }
                .loan-applications-banner .new-application-btn:hover {
                    background-color: #f0f0f0;
                    transform: translateY(-2px);
                }
                .loan-applications-banner .new-application-btn svg {
                    color: #800020;
                }

                /* Filter Section */
                .filter-section {
                    background-color: #fff;
                    border-radius: 8px;
                    padding: 25px 30px; /* Adjusted padding */
                    margin-bottom: 30px; /* Removed horizontal margin */
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .filter-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                }
                .filter-header h2 {
                    font-size: 1.2rem;
                    margin: 0;
                    color: #333;
                }
                .search-bar {
                    display: flex;
                    align-items: center;
                    border: 1px solid #ccc;
                    border-radius: 5px;
                    padding: 5px 10px;
                    width: 250px; /* Adjust as needed */
                }
                .search-bar input {
                    border: none;
                    outline: none;
                    flex-grow: 1;
                    padding: 5px;
                    font-size: 0.9rem;
                }
                .search-bar button {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 0 5px;
                    color: #555;
                }

                .filter-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin-bottom: 25px;
                }
                .filter-group label {
                    display: block;
                    font-size: 0.85rem;
                    color: #555;
                    margin-bottom: 8px;
                }
                .filter-group select {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    background-color: #f8f8f8;
                    font-size: 0.9rem;
                    cursor: pointer;
                }

                .filter-actions {
                    display: flex;
                    justify-content: flex-end;
                    gap: 15px;
                }
                .filter-actions button {
                    padding: 10px 20px;
                    border: none;
                    border-radius: 5px;
                    font-weight: bold;
                    cursor: pointer;
                    font-size: 0.9rem;
                    transition: background-color 0.3s ease, box-shadow 0.3s ease;
                }
                .filter-actions .reset-btn {
                    background-color: #f0f0f0;
                    color: #555;
                    border: 1px solid #ccc;
                }
                .filter-actions .reset-btn:hover {
                    background-color: #e0e0e0;
                }
                .filter-actions .apply-btn {
                    background-color: #800020; /* Burgundy */
                    color: white;
                }
                .filter-actions .apply-btn:hover {
                    background-color: #600018;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                }

                /* All Applications Table */
                .all-applications-section {
                    background-color: #fff;
                    border-radius: 8px;
                    padding: 25px 30px; /* Adjusted padding */
                    margin-bottom: 30px; /* Removed horizontal margin */
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .all-applications-section h2 {
                    font-size: 1.2rem;
                    margin-top: 0;
                    margin-bottom: 10px;
                    color: #333;
                }
                .applications-count {
                    font-size: 0.9rem;
                    color: #777;
                    margin-bottom: 20px;
                }

                .applications-table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 0.9rem;
                    margin-bottom: 20px;
                }
                .applications-table th, .applications-table td {
                    padding: 12px 15px;
                    text-align: left;
                    border-bottom: 1px solid #eee;
                }
                .applications-table th {
                    background-color: #f8f8f8;
                    font-weight: bold;
                    color: #555;
                    text-transform: uppercase;
                }
                .applications-table tbody tr:last-child td {
                    border-bottom: none;
                }
                .applications-table .status-badge {
                    padding: 5px 10px;
                    border-radius: 4px;
                    font-weight: bold;
                    font-size: 0.8rem;
                    color: white;
                    display: inline-block;
                }
                .applications-table .status-pending { background-color: #ffc107; color: #333; } /* Yellow */
                .applications-table .status-approved { background-color: #28a745; } /* Green */
                .applications-table .status-active { background-color: #17a2b8; } /* Info blue */
                .applications-table .status-completed { background-color: #6c757d; } /* Grey */
                .applications-table .status-rejected { background-color: #dc3545; } /* Red */

                .applications-table .action-buttons {
                    display: flex;
                    gap: 5px;
                }
                .applications-table .action-buttons button {
                    background: none;
                    border: none;
                    cursor: pointer;
                    color: #800020;
                    padding: 5px;
                    transition: color 0.3s ease;
                }
                .applications-table .action-buttons button:hover {
                    color: #600018;
                }
                .applications-table .action-buttons button svg {
                    width: 18px;
                    height: 18px;
                }

                /* Pagination */
                .pagination-controls {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-size: 0.9rem;
                    color: #555;
                }
                .pagination-controls .page-info {
                    margin-right: 20px;
                }
                .pagination-buttons button {
                    background-color: #f0f0f0;
                    border: 1px solid #ccc;
                    padding: 8px 12px;
                    border-radius: 4px;
                    cursor: pointer;
                    margin-left: 5px;
                    font-weight: bold;
                    transition: background-color 0.3s ease;
                }
                .pagination-buttons button:hover:not(:disabled) {
                    background-color: #e0e0e0;
                }
                .pagination-buttons button:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }
                .pagination-buttons button.active {
                    background-color: #800020;
                    color: white;
                    border-color: #800020;
                }
                .pagination-buttons button.active:hover {
                    background-color: #600018;
                }


                /* Responsive Adjustments */
                @media (max-width: 1200px) {
                    .app-header {
                        padding-left: 20px;
                        padding-right: 20px;
                    }
                    .view-applications-main-content {
                        padding-left: 20px;
                        padding-right: 20px;
                    }
                    .filter-grid {
                        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                    }
                    .applications-table {
                        overflow-x: auto; /* Enable horizontal scroll for table */
                        display: block;
                        white-space: nowrap; /* Prevent text wrapping in cells */
                    }
                    .applications-table thead, .applications-table tbody, .applications-table tr {
                        display: inline-block; /* Helps with horizontal scrolling */
                        width: 100%;
                    }
                    .applications-table th, .applications-table td {
                        width: auto; /* Let content dictate width */
                    }
                }

                @media (max-width: 768px) {
                    .app-header {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 10px 15px;
                    }
                    .app-header-left, .app-header-right {
                        width: 100%;
                        justify-content: space-between;
                        margin-bottom: 10px;
                    }
                    .app-nav-links {
                        flex-wrap: wrap;
                        justify-content: center;
                        margin-left: 0;
                        margin-top: 10px;
                    }
                    .app-nav-links a {
                        font-size: 13px;
                        padding: 5px;
                    }
                    .app-back-to-home {
                        margin-left: 0;
                        margin-top: 5px;
                    }
                    .loan-applications-banner {
                        flex-direction: column;
                        align-items: flex-start;
                        text-align: left;
                        padding: 20px;
                    }
                    .loan-applications-banner .new-application-btn {
                        margin-top: 15px;
                        width: 100%;
                        justify-content: center;
                    }
                    .filter-section, .all-applications-section {
                        padding: 20px;
                    }
                    .filter-header {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 15px;
                    }
                    .search-bar {
                        width: 100%;
                    }
                    .filter-grid {
                        grid-template-columns: 1fr;
                    }
                    .filter-actions {
                        flex-direction: column;
                        align-items: center;
                        gap: 10px;
                    }
                    .filter-actions button {
                        width: 100%;
                    }
                    .pagination-controls {
                        flex-direction: column;
                        gap: 10px;
                    }
                    .pagination-buttons {
                        display: flex;
                        justify-content: center;
                        width: 100%;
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
            <header className="app-header">
                <div className="app-header-left">
                    {/* Your Story Matters Tagline */}
                    <div className="app-logo-tagline">
                        <span>Your</span>
                        <span>Story</span>
                        <span>Matters</span>
                    </div>
                    {/* Absa Logo */}
                    <div className="app-absa-logo-img"></div>
                </div>
                <nav className="app-nav-links">
                    <a href="/dashboard">Dashboard</a>
                    <a href="/view-applications" className="active">Applications</a>
                    <a href="/documents">Documents</a>
                    <a href="/payments">Payments</a>
                    <a href="/resources">Resources</a>
                </nav>
                <div className="app-header-right">
                    <button className="icon-btn">{BellIcon}</button>
                    <div className="app-user-info">
                        {UserCircleIcon} Network Navigators
                    </div>
                </div>
            </header>

            {/* Main Content Wrapper */}
            <main className="view-applications-main-content">
                {/* Loan Applications Banner */}
                <section className="loan-applications-banner">
                    <div>
                        <h1>Loan Applications</h1>
                        <p>Manage and track all your SME loan applications</p>
                    </div>
                    <button className="new-application-btn" onClick={handleNewApplicationClick}>
                        {PlusIcon} New Application
                    </button>
                </section>

                {/* Filter Section */}
                <section className="filter-section">
                    <div className="filter-header">
                        <h2>Filter Applications</h2>
                        <div className="search-bar">
                            <input type="text" placeholder="Search applications..." />
                            <button>{SearchIcon}</button>
                        </div>
                    </div>

                    <div className="filter-grid">
                        <div className="filter-group">
                            <label htmlFor="status-filter">Status</label>
                            <select id="status-filter">
                                <option>All Statuses</option>
                                <option>Pending</option>
                                <option>Approved</option>
                                <option>Active</option>
                                <option>Completed</option>
                                <option>Rejected</option>
                            </select>
                        </div>
                        <div className="filter-group">
                            <label htmlFor="date-range-filter">Date Range</label>
                            <select id="date-range-filter">
                                <option>All Time</option>
                                <option>Last 7 Days</option>
                                <option>Last 30 Days</option>
                                <option>This Year</option>
                            </select>
                        </div>
                        <div className="filter-group">
                            <label htmlFor="amount-range-filter">Amount Range</label>
                            <select id="amount-range-filter">
                                <option>All Amounts</option>
                                <option>R0 - R100,000</option>
                                <option>R100,001 - R500,000</option>
                                <option>R500,001+</option>
                            </select>
                        </div>
                        <div className="filter-group">
                            <label htmlFor="purpose-filter">Purpose</label>
                            <select id="purpose-filter">
                                <option>All Purposes</option>
                                <option>Working Capital</option>
                                <option>Business Expansion</option>
                                <option>Equipment Purchase</option>
                                <option>Inventory Finance</option>
                            </select>
                        </div>
                    </div>

                    <div className="filter-actions">
                        <button className="reset-btn">Reset Filters</button>
                        <button className="apply-btn">Apply Filters</button>
                    </div>
                </section>

                {/* All Applications Table */}
                <section className="all-applications-section">
                    <h2>All Applications</h2>
                    <p className="applications-count">Showing {applications.length} of {applications.length} applications</p>

                    <div style={{ overflowX: 'auto' }}> {/* Container for horizontal scrolling on small screens */}
                        <table className="applications-table">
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
                                {applications.map((app, index) => (
                                    <tr key={index}>
                                        <td>{app.id}</td>
                                        <td>{app.date}</td>
                                        <td>{app.purpose}</td>
                                        <td>{app.amount}</td>
                                        <td>{app.term}</td>
                                        <td><span className={`status-badge status-${app.status.toLowerCase().replace(' ', '-')}`}>{app.status}</span></td>
                                        <td>
                                            <div className="action-buttons">
                                                {app.action === 'X' ? (
                                                    <button title="Cancel">{XCircleIcon}</button>
                                                ) : app.action === '+' ? (
                                                    <button title="Add More">{FilePlusIcon}</button>
                                                ) : (
                                                    <button title="View Details">{EyeIcon}</button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="pagination-controls">
                        <span className="page-info">Showing 1 to {applications.length} of {applications.length} entries</span>
                        <div className="pagination-buttons">
                            <button disabled>Previous</button>
                            <button className="active">1</button>
                            <button disabled>Next</button>
                        </div>
                    </div>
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
}