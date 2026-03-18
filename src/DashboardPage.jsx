import React from 'react';
import { useNavigate } from 'react-router-dom';

// --- SVG Icons for Dashboard ---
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

const ShieldIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
);

const ClockIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
);

const LineChartIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>
);

const ArrowRightIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
);

const DotIcon = ({ color }) => (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="5" cy="5" r="5" fill={color} />
    </svg>
);


// Renamed from DashboardPage to Dashboard for consistency with main.jsx
export default function Dashboard() {
    const navigate = useNavigate();

    // Dummy data for tables and cards
    const activeLoans = [
        { id: 'L-20250214-001', purpose: 'Expansion', amount: 'R500,000', interest: '8.5%', status: 'Active', action: 'View' },
        { id: 'L-20250214-042', purpose: 'Equipment', amount: 'R250,000', interest: '7.9%', status: 'Active', action: 'View' },
    ];

    const pendingApplications = [
        { id: 'L-20250214-089', purpose: 'Working Capital', amount: 'R250,000', interest: '8.2%', status: 'Pending', action: 'Track' },
    ];

    const recentApplicationStatus = [
        { stage: 'Application Submitted', date: 'May 10, 2025 - 10:23 AM', active: true },
        { stage: 'Initial Review', date: 'May 10, 2025 - 11:30 AM', active: true },
        { stage: 'Documents Verified', date: 'May 11, 2025 - 09:56 AM', active: true },
        { stage: 'Credit Assessment', date: 'In Progress', active: true, isCreditAssessment: true },
        { stage: 'Final Approval', date: 'Pending', active: false },
    ];

    const upcomingPayments = [
        // Placeholder data as image is cut off
        { id: 'L-20250214-001', dueDate: 'Jun 15, 2025', amount: 'R25,000', status: 'Due', action: 'Pay Now' },
        { id: 'L-20250214-042', dueDate: 'Jul 1, 2025', amount: 'R12,500', status: 'Upcoming', action: 'View' },
    ];

    // Function to handle navigation to the new application page
    const handleNewApplicationClick = () => {
        navigate('/application'); // Navigate to the '/application' path
    };

    const handleViewApplicationClick = () => {
        navigate('/view'); // Navigate to the '/application' path
    };

    const handleCreditScoreClick = () => {
        navigate('/credit-score'); // Navigate to the '/credit-score' path 
    }

    const handleDocumentsClick = () => {
        navigate('/documents'); // Navigate to the '/documents' path
    };

    const handlePaymentsClick = () => {
        navigate('/payments'); // Navigate to the '/payments' path
    };

    const handleResourcesClick = () => {
        navigate('/resources'); 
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

                /* Main Content */
                .dashboard-main-content {
                    padding: 30px 40px;
                    flex-grow: 1;
                }

                .dashboard-welcome-section {
                    background-color: #800020; /* Burgundy */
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
                .dashboard-new-application-btn {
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
                .dashboard-new-application-btn:hover {
                    background-color: #f0f0f0;
                    transform: translateY(-2px);
                }
                .dashboard-new-application-btn svg {
                    color: #800020;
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
                    color: rgba(128, 0, 32, 0.1); /* Light burgundy */
                    font-size: 60px; /* Adjust size of background icon */
                    line-height: 1;
                    pointer-events: none;
                    transform: rotate(-15deg);
                }
                .dashboard-card .icon-background svg {
                    width: 80px;
                    height: 80px;
                }
                .dashboard-card.credit-score .main-value {
                    color: #28a745; /* Green for excellent */
                }
                .dashboard-card.credit-score .sub-text span {
                    color: #28a745;
                    font-weight: bold;
                }


                /* Loan Overview & Recent Application Status */
                .dashboard-lower-sections {
                    display: grid;
                    grid-template-columns: 2fr 1fr; /* Loan Overview wider than Status */
                    gap: 30px;
                    margin-bottom: 30px;
                }

                .dashboard-table-section, .dashboard-status-section {
                    background: #fff;
                    border-radius: 8px;
                    padding: 25px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .dashboard-table-section h3, .dashboard-status-section h3 {
                    font-size: 1.2rem;
                    margin-top: 0;
                    margin-bottom: 20px;
                    color: #333;
                }

                /* Table Styling */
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
                .dashboard-table tbody tr:last-child td {
                    border-bottom: none;
                }
                .dashboard-table .status-badge {
                    padding: 5px 10px;
                    border-radius: 4px;
                    font-weight: bold;
                    font-size: 0.8rem;
                    color: white;
                    display: inline-block;
                }
                .dashboard-table .status-active {
                    background-color: #28a745; /* Green */
                }
                .dashboard-table .status-pending {
                    background-color: #ffc107; /* Yellow */
                    color: #333;
                }
                .dashboard-table .action-link {
                    color: #800020;
                    text-decoration: none;
                    font-weight: bold;
                }
                .dashboard-table .action-link:hover {
                    text-decoration: underline;
                }

                /* Recent Application Status Styling */
                .dashboard-status-list {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                .dashboard-status-item {
                    display: flex;
                    align-items: flex-start;
                    margin-bottom: 15px;
                    font-size: 0.95rem;
                    color: #555;
                }
                .dashboard-status-item .status-dot {
                    margin-right: 10px;
                    margin-top: 5px; /* Align dot with text */
                    flex-shrink: 0;
                }
                .dashboard-status-item .status-text strong {
                    display: block;
                    color: #333;
                    font-weight: normal; /* Override default strong bold */
                }
                .dashboard-status-item .status-text .date {
                    font-size: 0.85rem;
                    color: #777;
                }
                .dashboard-status-item.active .status-text strong {
                    font-weight: bold;
                }
                .dashboard-status-item.pending .status-text {
                    opacity: 0.6; /* Dim pending items */
                }
                .dashboard-status-all-details {
                    color: #800020;
                    text-decoration: none;
                    font-weight: bold;
                    font-size: 0.9rem;
                    display: block;
                    margin-top: 20px;
                    text-align: right;
                }
                .dashboard-status-all-details:hover {
                    text-decoration: underline;
                }

                /* Upcoming Payments */
                .dashboard-upcoming-payments {
                    background: #fff;
                    border-radius: 8px;
                    padding: 25px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .dashboard-upcoming-payments h3 {
                    font-size: 1.2rem;
                    margin-top: 0;
                    margin-bottom: 20px;
                    color: #333;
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
                    .dashboard-summary-cards, .dashboard-lower-sections, .dashboard-bottom-cards {
                        grid-template-columns: 1fr; /* Stack columns on smaller screens */
                    }
                    .dashboard-lower-sections {
                        grid-template-columns: 1fr;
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
                        position: static; /* Remove absolute positioning on small screens */
                        text-align: left;
                        margin-right: 0;
                        margin-bottom: 10px;
                        transform: none; /* Remove rotation */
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
                    .dashboard-new-application-btn {
                        margin-top: 15px;
                        width: 100%;
                        justify-content: center;
                    }
                    .dashboard-card, .dashboard-table-section, .dashboard-status-section, .dashboard-upcoming-payments {
                        padding: 20px;
                    }
                    .dashboard-table th, .dashboard-table td {
                        padding: 8px 10px;
                        font-size: 0.85rem;
                    }
                    .dashboard-table .status-badge {
                        padding: 3px 6px;
                        font-size: 0.7rem;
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
                    <a href="/dashboard" className="active">Dashboard</a>
                    {/* Updated: Added onClick handler to navigate to view applications page */}
                    <a href="/view">Applications</a>
                    <a href="/documents">Documents</a>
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
                        <h1>Welcome, Network Navigators</h1>
                        <p>Here's your SME loan application summary</p>
                    </div>
                    <button className="dashboard-new-application-btn" onClick={handleNewApplicationClick}>
                        {PlusIcon} New Application
                    </button>
                </section>

                {/* Summary Cards */}
                <section className="dashboard-summary-cards">
                    <div className="dashboard-card">
                        <h3>Active Loans</h3>
                        <div className="main-value">2</div>
                        <p className="sub-text">Total value: R750,000</p>
                        <a href="#" className="view-details-link">
                            View Details {ArrowRightIcon}
                        </a>
                        <div className="icon-background">{ShieldIcon}</div>
                    </div>

                    <div className="dashboard-card">
                        <h3>Pending Applications</h3>
                        <div className="main-value">1</div>
                        <p className="sub-text">Requested Amount: R250,000</p>
                        <a href="/view" className="view-details-link">
                            View Details {ArrowRightIcon}
                        </a>
                        <div className="icon-background">{ClockIcon}</div>
                    </div>

                    <div className="dashboard-card credit-score">
                        <h3>Credit Score</h3>
                        <div className="main-value">720</div>
                        <p className="sub-text">Excellent <span>+15</span></p>
                        <a href="#" onClick={handleCreditScoreClick} className="view-details-link">
                            View Details {ArrowRightIcon}
                        </a>
                        <div className="icon-background">{LineChartIcon}</div>
                    </div>
                </section>

                {/* Loan Overview & Recent Application Status */}
                <section className="dashboard-lower-sections">
                    <div className="dashboard-table-section">
                        <h3>Loan Overview</h3>
                        <table className="dashboard-table">
                            <thead>
                                <tr>
                                    <th>Loan ID</th>
                                    <th>Purpose</th>
                                    <th>Amount</th>
                                    <th>Interest</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activeLoans.map((loan, index) => (
                                    <tr key={index}>
                                        <td>{loan.id}</td>
                                        <td>{loan.purpose}</td>
                                        <td>{loan.amount}</td>
                                        <td>{loan.interest}</td>
                                        <td><span className={`status-badge status-${loan.status.toLowerCase()}`}>{loan.status}</span></td>
                                        <td><a href="#" className="action-link">{loan.action}</a></td>
                                    </tr>
                                ))}
                                {pendingApplications.map((loan, index) => (
                                    <tr key={index}>
                                        <td>{loan.id}</td>
                                        <td>{loan.purpose}</td>
                                        <td>{loan.amount}</td>
                                        <td>{loan.interest}</td>
                                        <td><span className={`status-badge status-${loan.status.toLowerCase()}`}>{loan.status}</span></td>
                                        <td><a href="#" className="action-link">{loan.action}</a></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="dashboard-status-section">
                        <h3>Recent Application Status</h3>
                        <ul className="dashboard-status-list">
                            {recentApplicationStatus.map((item, index) => (
                                <li key={index} className={`dashboard-status-item ${item.active ? 'active' : 'pending'}`}>
                                    <span className="status-dot">
                                        <DotIcon color={item.isCreditAssessment ? '#ffc107' : (item.active ? '#28a745' : '#ccc')} />
                                    </span>
                                    <div className="status-text">
                                        <strong>{item.stage}</strong>
                                        <span className="date">{item.date}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <a href="#" className="dashboard-status-all-details">View Full Details {ArrowRightIcon}</a>
                    </div>
                </section>

                {/* Upcoming Payments */}
                <section className="dashboard-upcoming-payments">
                    <h3>Upcoming Payments</h3>
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Loan ID</th>
                                <th>Due Date</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {upcomingPayments.map((payment, index) => (
                                <tr key={index}>
                                    <td>{payment.id}</td>
                                    <td>{payment.dueDate}</td>
                                    <td>{payment.amount}</td>
                                    <td><span className={`status-badge status-${payment.status.toLowerCase().replace(' ', '-')}`}>{payment.status}</span></td>
                                    <td><a href="#" className="action-link">{payment.action}</a></td>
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
}