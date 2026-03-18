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

const CalendarIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const MoneyIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 5H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"></path>
    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path>
  </svg>
);

const CheckCircleIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const BankIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18"></path>
    <path d="M3 10h18"></path>
    <path d="M5 6l7-3 7 3"></path>
    <path d="M4 10v11"></path>
    <path d="M20 10v11"></path>
    <path d="M8 14v7"></path>
    <path d="M12 14v7"></path>
    <path d="M16 14v7"></path>
  </svg>
);

const CreditCardIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
    <line x1="1" y1="10" x2="23" y2="10"></line>
  </svg>
);

const PaymentsPage = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const upcomingPayments = [
    { id: 'L-20250214-001', dueDate: 'Apr 01, 2025', amount: 'R12,500', principal: 'R8,340', interest: 'R4,160', status: 'Upcoming', action: 'Pay Now' },
    { id: 'L-20240807-042', dueDate: 'Apr 07, 2025', amount: 'R6,250', principal: 'R4,570', interest: 'R1,680', status: 'Upcoming', action: 'Pay Now' },
    { id: 'L-20250214-001', dueDate: 'May 01, 2025', amount: 'R12,500', principal: 'R8,410', interest: 'R4,090', status: 'Scheduled', action: 'Details' },
  ];

  const paymentHistory = [
    { id: 'L-20250214-001', paymentDate: 'Mar 01, 2025', amount: 'R12,500', method: 'EFT', reference: 'PAY-7891254', status: 'Completed', action: 'Receipt' },
    { id: 'L-20240807-042', paymentDate: 'Mar 07, 2025', amount: 'R6,250', method: 'Debit Order', reference: 'PAY-7892156', status: 'Completed', action: 'Receipt' },
    { id: 'L-20250214-001', paymentDate: 'Feb 01, 2025', amount: 'R12,500', method: 'EFT', reference: 'PAY-7742315', status: 'Completed', action: 'Receipt' },
    { id: 'L-20240807-042', paymentDate: 'Feb 07, 2025', amount: 'R6,250', method: 'Debit Order', reference: 'PAY-7745697', status: 'Completed', action: 'Receipt' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="dashboard-container">
      <style>
        {`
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

          /* Mobile Menu */
          .dashboard-mobile-menu {
            background-color: #800020;
            padding: 0.5rem 1rem 0.75rem;
          }

          .dashboard-mobile-menu ul {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
          }

          .dashboard-mobile-menu a {
            display: block;
            padding: 0.5rem 0.75rem;
            color: #fff;
            text-decoration: none;
            border-radius: 0.25rem;
            font-weight: 500;
          }

          .dashboard-mobile-menu a:hover {
            background-color: #a00028;
          }

          .dashboard-mobile-menu a.active {
            background-color: #a00028;
            font-weight: 700;
          }

          .dashboard-mobile-menu .user-info {
            display: flex;
            align-items: center;
            padding: 0.5rem 0.75rem;
            border-top: 1px solid #a00028;
            margin-top: 0.5rem;
            gap: 0.5rem;
            color: #fff;
          }

          /* Main Content */
          .dashboard-main-content {
            padding: 2rem 2.5rem;
            flex-grow: 1;
          }

          .dashboard-welcome-section {
            background-color: #800020;
            color: #fff;
            padding: 1.5rem 1.875rem;
            border-radius: 0.5rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          }

          .dashboard-welcome-section h1 {
            font-size: 1.875rem;
            font-weight: 700;
            margin: 0 0 0.5rem;
          }

          .dashboard-welcome-section p {
            font-size: 1rem;
            margin: 0;
            color: #f0f0f0;
          }

          .dashboard-new-application-btn {
            background-color: #fff;
            color: #800020;
            border: none;
            padding: 0.625rem 1.25rem;
            border-radius: 0.3125rem;
            font-weight: 700;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.3125rem;
            transition: background-color 0.3s ease, transform 0.2s ease;
          }

          .dashboard-new-application-btn:hover {
            background-color: #f0f0f0;
            transform: translateY(-2px);
          }

          /* Summary Cards */
          .dashboard-summary-cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(17.5rem, 1fr));
            gap: 1.875rem;
            margin-bottom: 2rem;
          }

          .dashboard-card {
            background: #fff;
            border-radius: 0.5rem;
            padding: 1.5625rem;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            position: relative;
            overflow: hidden;
          }

          .dashboard-card h3 {
            font-size: 1.125rem;
            margin: 0 0 0.625rem;
            color: #555;
            font-weight: 600;
          }

          .dashboard-card .main-value {
            font-size: 2rem;
            font-weight: 700;
            color: #333;
            margin-bottom: 0.625rem;
          }

          .dashboard-card .sub-text {
            font-size: 0.875rem;
            color: #777;
            margin-bottom: 1.25rem;
          }

          .dashboard-card .view-details-link {
            color: #800020;
            text-decoration: none;
            font-weight: 600;
            font-size: 0.875rem;
            display: flex;
            align-items: center;
            gap: 0.3125rem;
            border-top: 1px solid #eee;
            padding-top: 1rem;
            margin-top: 1rem;
          }

          .dashboard-card .view-details-link:hover {
            text-decoration: underline;
          }

          .dashboard-card .icon-background {
            position: absolute;
            top: 0.9375rem;
            right: 0.9375rem;
            color: rgba(128, 0, 32, 0.1);
            pointer-events: none;
          }

          /* Tables */
          .dashboard-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.875rem;
            background: #fff;
            border-radius: 0.5rem;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            margin-bottom: 2rem;
            padding: 1.5625rem;
          }

          .dashboard-table h2 {
            font-size: 1.25rem;
            font-weight: 700;
            color: #333;
            margin: 0 0 1rem;
          }

          .dashboard-table th, .dashboard-table td {
            padding: 0.75rem 0.9375rem;
            text-align: left;
            border-bottom: 1px solid #eee;
          }

          .dashboard-table th {
            background-color: #f8f8f8;
            font-weight: 700;
            color: #555;
            text-transform: uppercase;
          }

          .dashboard-table tr:hover {
            background-color: #f9f9f9;
          }

          .status-badge {
            padding: 0.3125rem 0.625rem;
            border-radius: 0.25rem;
            font-weight: 600;
            font-size: 0.75rem;
          }

          .status-upcoming { background-color: #dbeafe; color: #1e40af; }
          .status-scheduled { background-color: #e5e7eb; color: #4b5563; }
          .status-completed { background-color: #dcfce7; color: #166534; }

          .action-link {
            color: #800020;
            text-decoration: none;
            font-weight: 600;
          }

          .action-link:hover {
            text-decoration: underline;
          }

          .pagination {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 1px solid #eee;
          }

          .pagination a {
            padding: 0.25rem 0.75rem;
            border-radius: 0.25rem;
            text-decoration: none;
            color: #333;
            background-color: #e5e7eb;
          }

          .pagination a:hover {
            background-color: #d1d5db;
          }

          .pagination a.active {
            background-color: #800020;
            color: #fff;
          }

          /* Payment Methods and Settings */
          .payment-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
            gap: 1.5rem;
            margin-bottom: 2rem;
          }

          .payment-section {
            background: #fff;
            padding: 1.5625rem;
            border-radius: 0.5rem;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          }

          .payment-section h2 {
            font-size: 1.25rem;
            font-weight: 700;
            color: #333;
            margin: 0 0 1rem;
          }

          .payment-method, .payment-setting {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            border: 1px solid #eee;
            border-radius: 0.5rem;
            margin-bottom: 1rem;
          }

          .payment-method .icon {
            background-color: #dbeafe;
            color: #1e40af;
            padding: 0.5rem;
            border-radius: 50%;
            margin-right: 0.75rem;
          }

          .payment-setting {
            border-bottom: 1px solid #eee;
            padding-bottom: 0.75rem;
            margin-bottom: 0;
          }

          .toggle-switch {
            position: relative;
            display: inline-flex;
            align-items: center;
          }

          .toggle-switch input {
            opacity: 0;
            width: 0;
            height: 0;
          }

          .toggle-slider {
            width: 2.75rem;
            height: 1.5rem;
            background-color: #d1d5db;
            border-radius: 9999px;
            position: relative;
            cursor: pointer;
            transition: background-color 0.3s;
          }

          .toggle-slider::after {
            content: '';
            position: absolute;
            width: 1.25rem;
            height: 1.25rem;
            left: 0.125rem;
            top: 0.125rem;
            background-color: #fff;
            border-radius: 50%;
            border: 1px solid #d1d5db;
            transition: transform 0.3s;
          }

          .toggle-switch input:checked + .toggle-slider {
            background-color: #800020;
          }

          .toggle-switch input:checked + .toggle-slider::after {
            transform: translateX(1.25rem);
            border-color: #fff;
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
        `}
      </style>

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
                    {/* Updated: Added onClick handler to navigate to view applications page */}
                    <a href="/view">Applications</a>
                    <a href="/documents">Documents</a>
                    <a href="/payments" className="active">Payments</a>
                    <a href="/resources">Resources</a>
                </nav>
                <div className="dashboard-header-right">
                    <button className="icon-btn">{BellIcon}</button>
                    <div className="dashboard-user-info">
                        {UserCircleIcon} Network Navigators
                    </div>
                </div>
            </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="dashboard-mobile-menu lg:hidden">
          <ul>
            <li><a href="#" onClick={() => handleNavigation('/dashboard')}>Dashboard</a></li>
            <li><a href="#" onClick={() => handleNavigation('/applications')}>Applications</a></li>
            <li><a href="#" onClick={() => handleNavigation('/documents')}>Documents</a></li>
            <li><a href="#" onClick={() => handleNavigation('/payments')} className="active">Payments</a></li>
            <li><a href="#" onClick={() => handleNavigation('/resources')}>Resources</a></li>
          </ul>
          <div className="user-info">
            <div className="user-icon">{BankIcon}</div>
            <div>
              <p className="font-semibold">Network Navigators</p>
              <p className="text-xs">Premium Account</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="dashboard-main-content">
        {/* Payments Header */}
        <section className="dashboard-welcome-section">
          <div>
            <h1>Payment Center</h1>
            <p>Manage all your loan repayments in one place</p>
          </div>
          <button className="dashboard-new-application-btn">
            {CreditCardIcon}
            Make a Payment
          </button>
        </section>

        {/* Summary Stats */}
        <section className="dashboard-summary-cards">
          <div className="dashboard-card">
            <h3>Next Payment Due</h3>
            <div className="main-value">Apr 01, 2025</div>
            <p className="sub-text">Amount: R12,500</p>
            <a href="#" className="view-details-link">
              Pay now
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <div className="icon-background">{CalendarIcon}</div>
          </div>
          <div className="dashboard-card">
            <h3>Total Outstanding</h3>
            <div className="main-value">R682,500</div>
            <p className="sub-text">Across all active loans</p>
            <a href="#" className="view-details-link">
              View details
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <div className="icon-background">{MoneyIcon}</div>
          </div>
          <div className="dashboard-card">
            <h3>Payment History</h3>
            <div className="main-value">6</div>
            <p className="sub-text">Payments made this year</p>
            <a href="#" className="view-details-link">
              View history
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <div className="icon-background">{CheckCircleIcon}</div>
          </div>
        </section>

        {/* Upcoming Payments */}
        <section className="dashboard-table">
          <h2>Upcoming Payments</h2>
          <table>
            <thead>
              <tr>
                <th>Loan ID</th>
                <th>Due Date</th>
                <th>Amount</th>
                <th>Principal</th>
                <th>Interest</th>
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
                  <td>{payment.principal}</td>
                  <td>{payment.interest}</td>
                  <td><span className={`status-badge status-${payment.status.toLowerCase()}`}>{payment.status}</span></td>
                  <td><a href="#" className="action-link">{payment.action}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Payment History */}
        <section className="dashboard-table">
          <h2>Payment History</h2>
          <table>
            <thead>
              <tr>
                <th>Loan ID</th>
                <th>Payment Date</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Reference</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((history, index) => (
                <tr key={index}>
                  <td>{history.id}</td>
                  <td>{history.paymentDate}</td>
                  <td>{history.amount}</td>
                  <td>{history.method}</td>
                  <td>{history.reference}</td>
                  <td><span className={`status-badge status-${history.status.toLowerCase()}`}>{history.status}</span></td>
                  <td><a href="#" className="action-link">{history.action}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="pagination">
            <span className="text-sm text-gray-600">Showing 4 of 24 payments</span>
            <div className="flex gap-0.5">
              <a href="#" className="">1</a>
              <a href="#" className="active">2</a>
              <a href="#" className="">3</a>
              <a href="#" className="">...</a>
              <a href="#" className="">6</a>
            </div>
          </div>
        </section>

        {/* Payment Methods and Settings */}
        <section className="payment-grid">
          <div className="payment-section">
            <div className="flex justify-between items-center mb-4">
              <h2>Payment Methods</h2>
              <a href="#" className="action-link text-sm">+ Add new</a>
            </div>
            <div className="payment-method">
              <div className="flex items-center">
                <span className="icon">{BankIcon}</span>
                <div>
                  <p className="font-medium">ABSA Business Account</p>
                  <p className="text-sm text-gray-500">**** **** **** 3542</p>
                </div>
              </div>
              <div className="flex gap-2">
                <span className="text-green-600 text-sm bg-green-100 px-2 py-1 rounded">Default</span>
                <a href="#" className="text-gray-500 hover:text-gray-700">{CreditCardIcon}</a>
              </div>
            </div>
            <div className="payment-method">
              <div className="flex items-center">
                <span className="icon">{CreditCardIcon}</span>
                <div>
                  <p className="font-medium">Business Credit Card</p>
                  <p className="text-sm text-gray-500">**** **** **** 7891</p>
                </div>
              </div>
              <a href="#" className="text-gray-500 hover:text-gray-700">{CreditCardIcon}</a>
            </div>
          </div>
          <div className="payment-section">
            <h2>Payment Settings</h2>
            <div className="payment-setting">
              <div>
                <p className="font-medium">Automatic Payments</p>
                <p className="text-sm text-gray-500">Debit orders for all loans</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked readOnly />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <div className="payment-setting">
              <div>
                <p className="font-medium">Payment Reminders</p>
                <p className="text-sm text-gray-500">Email and SMS notifications</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked readOnly />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <div className="payment-setting">
              <div>
                <p className="font-medium">Early Payment Options</p>
                <p className="text-sm text-gray-500">Enable early repayment</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked readOnly />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <div className="payment-setting">
              <div>
                <p className="font-medium">Payment Receipts</p>
                <p className="text-sm text-gray-500">Auto-generate PDF receipts</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked readOnly />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </section>

        {/* Footer */}
      <footer className="dashboard-footer">
        <div className="container mx-auto px-4">
          <div className="footer-grid">
            <div>
              <h4>About ABSA</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Media Centre</a></li>
                <li><a href="#">Investor Relations</a></li>
              </ul>
            </div>
            <div>
              <h4>Products</h4>
              <ul>
                <li><a href="#">Business Loans</a></li>
                <li><a href="#">Banking Solutions</a></li>
                <li><a href="#">Insurance</a></li>
                <li><a href="#">Investments</a></li>
              </ul>
            </div>
            <div>
              <h4>Support</h4>
              <ul>
                <li><a href="#">Help Centre</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Security Centre</a></li>
                <li><a href="#">Report Fraud</a></li>
              </ul>
            </div>
            <div>
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">POPI Act</a></li>
                <li><a href="#">Disclaimers</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p>© 2025 ABSA Bank. All rights reserved.</p>
          </div>
        </div>
      </footer>
      </main>
    </div>
  );
};

export default PaymentsPage;