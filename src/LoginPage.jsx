import React from 'react';
import { useNavigate } from 'react-router-dom';

// --- SVG Icons (using placeholder for now if not provided, you can replace with actual SVG paths) ---
const QuestionMarkCircleIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>
);

const PhoneIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2 2.18 2 2 0 0 1 4.08 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-1.18 2.19l-.73.27a2 2 0 0 0-.96 1.07A10.51 10.51 0 0 0 12 22a10.51 10.51 0 0 0 4.09-1.37 2 2 0 0 0 1.07-.96l.27-.73A2 2 0 0 1 21.27 15.81a12.84 12.84 0 0 0 2.81.7H22z"></path>
    </svg>
);

const UserIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7.5" r="4.5"></circle>
    </svg>
);

const KeyboardIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect>
        <line x1="10" y1="12" x2="14" y2="12"></line>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
        <line x1="7" y1="12" x2="7.01" y2="12"></line>
        <line x1="17" y1="12" x2="17.01" y2="12"></line>
        <line x1="7" y1="17" x2="7.01" y2="17"></line>
        <line x1="17" y1="17" x2="17.01" y2="17"></line>
    </svg>
);

const CheckCircleIcon = ( // For the green checkmark
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-8.83"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
);

const LockIcon = ( // For Security centre
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
);

const LightbulbIcon = ( // For Latest scams and schemes
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z"></path>
        <path d="M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2z"></path>
        <path d="M15 12h2a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v2H7a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2"></path>
    </svg>
);

const ShoppingBagIcon = ( // For Shop online with ease
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
);

const LandmarkIcon = ( // For Grandmark International Pty Ltd
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="3" y1="22" x2="21" y2="22"></line>
        <path d="M12 14.5V2L22 7V22H2V7L12 2V14.5"></path>
        <path d="M9 12h6"></path>
    </svg>
);

const CreditCardIcon = ( // For Explore more ways to do your banking
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
        <line x1="1" y1="10" x2="23" y2="10"></line>
    </svg>
);

const CalendarIcon = ( // For Next planned maintenance
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
);

const PlusCircleIcon = ( // For 2025 Benefits and Pricing
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="16"></line>
        <line x1="8" y1="12" x2="16" y2="12"></line>
    </svg>
);


export default function LoginPage() {
    const navigate = useNavigate();

    const handleLoginSubmit = (event) => {
        event.preventDefault(); 
        navigate('/dashboard'); // Redirect to the dashboard after login
    };

    return (
        <div className="login-page-container">
            <style>{`
                .login-page-container {
                    font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
                    background-color: #f2f2f2; /* Light grey background for the whole page */
                    color: #333;
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                }

                /* Header */
                .login-header {
                    background: #fff;
                    padding: 10px 40px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                    border-bottom: 1px solid #e0e0e0;
                }

                .login-header-left {
                    display: flex;
                    align-items: center;
                }

                .login-logo-tagline {
                    display: flex;
                    flex-direction: column;
                    font-weight: bold;
                    font-size: 10px;
                    line-height: 1.1;
                    color: #4a4a4a;
                    margin-right: 10px;
                    text-align: right; /* Add this line to align text to the right */
                }

                .login-absa-logo {
                    height: 40px;
                    width: 80px;
                    background-image: url('absa-logo.jpeg');
                    background-size: contain;
                    background-repeat: no-repeat;
                    background-position: center;
                    margin-left: -23px; /* Space from tagline */
                }

                .login-header-right {
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }

                .login-top-nav-link {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    text-decoration: none;
                    color: #555;
                    font-size: 13px;
                    font-weight: 500;
                    transition: color 0.3s ease;
                }
                .login-top-nav-link:hover {
                    color: #800020;
                }
                .login-top-nav-link svg {
                    color: #555;
                }

                .login-button-group {
                    display: flex;
                    gap: 10px;
                    margin-left: 20px;
                }

                .login-button-group button {
                    border: 1px solid #ccc;
                    background-color: #f8f8f8;
                    padding: 8px 15px;
                    border-radius: 4px;
                    font-size: 13px;
                    cursor: pointer;
                    transition: background-color 0.3s ease, border-color 0.3s ease;
                }
                .login-button-group button:hover {
                    background-color: #eee;
                }
                .login-button-group .active-btn {
                    background-color: #800020; /* Burgundy */
                    color: white;
                    border-color: #800020;
                }
                .login-button-group .active-btn:hover {
                    background-color: #600018;
                }

                /* Language selection */
                .login-lang-select {
                    font-size: 13px;
                    color: #555;
                }
                .login-lang-select select {
                    border: none;
                    background: transparent;
                    font-size: 13px;
                    color: #555;
                    cursor: pointer;
                    padding: 2px 0;
                }
                .login-lang-select select:focus {
                    outline: none;
                }


                /* Main Content Area */
                .login-main-content {
                    display: flex;
                    padding: 30px 40px;
                    gap: 30px;
                    flex-grow: 1; /* Allows it to take up available space */
                }

                /* Left Section - Login Form */
                .login-left-panel {
                    flex: 1;
                    max-width: 400px; /* Constrain width */
                    background: #fff;
                    border-radius: 8px;
                    padding: 30px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }

                .login-header-area {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    margin-bottom: 20px;
                }
                .login-icon-box {
                    background-color: #f0f0f0;
                    border-radius: 50%;
                    width: 50px;
                    height: 50px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
                .login-icon-box svg {
                    width: 24px;
                    height: 24px;
                    color: #800020; /* Burgundy */
                }
                .login-details-title {
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: #333;
                }

                .login-virtual-keyboard {
                    display: flex;
                    align-items: center;
                    justify-content: flex-end;
                    gap: 8px;
                    color: #555;
                    font-size: 13px;
                    cursor: pointer;
                    margin-top: -15px; /* Adjust spacing */
                    margin-bottom: 20px;
                }
                .login-virtual-keyboard svg {
                    color: #800020;
                }

                .login-form-group {
                    margin-bottom: 15px;
                }
                .login-form-group label {
                    display: flex;
                    align-items: center;
                    font-weight: bold;
                    color: #555;
                    margin-bottom: 8px;
                    cursor: pointer; /* Makes labels clickable for their input */
                }
                .login-form-group label svg {
                    margin-right: 8px;
                    color: #800020;
                }
                .login-warning-text {
                    font-size: 15px;
                    color: #555;
                    text-align: center;
                    margin-top: 2px;
                    margin-bottom: 20px;
                }
                .login-form-group input {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    font-size: 1rem;
                    box-sizing: border-box; /* Include padding in width */
                }
                .login-form-group input:focus {
                    outline: none;
                    border-color: #800020;
                    box-shadow: 0 0 0 2px rgba(128, 0, 32, 0.2);
                }

                .login-disclaimer {
                    font-size: 0.8rem;
                    color: #777;
                    margin-top: 5px;
                    margin-bottom: -10px;
                }

                .login-form-buttons {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                    margin-top: 20px;
                }
                .login-form-buttons button {
                    width: 100%;
                    padding: 12px;
                    border: none;
                    border-radius: 5px;
                    font-size: 1rem;
                    font-weight: bold;
                    cursor: pointer;
                    transition: background-color 0.3s ease, box-shadow 0.3s ease;
                }
                .login-next-btn {
                    background-color: #ff5722; /* Orange-red from image */
                    color: white;
                }
                .login-next-btn:hover {
                    background-color: #e64a19;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                }
                .login-forgot-pin-btn {
                    background-color: #f2f2f2;
                    color: #ff5722;
                    border: 1px solid #ff5722;
                }
                .login-forgot-pin-btn:hover {
                    background-color: #ffe0b2;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                }


                /* Right Section */
                .login-right-panel {
                    flex: 2;
                    display: flex;
                    flex-direction: column;
                    gap: 30px;
                    min-width: 500px;
                }

                .login-top-banner {
                    background-color: #800020; /* Burgundy */
                    color: white;
                    padding: 20px 30px;
                    border-radius: 8px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .login-top-banner h2 {
                    font-size: 1.8rem;
                    margin: 0;
                }
                .login-top-banner p {
                    font-size: 0.9rem;
                    margin: 5px 0 0;
                    color: #f0f0f0;
                }
                .login-banner-image {
                    width: 120px; /* Adjust size as needed */
                    height: 80px;
                    background-color: #ff5722; /* Placeholder for banner image */
                    border-radius: 5px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-weight: bold;
                    font-size: 0.8rem;
                }

                .login-info-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                    flex-grow: 1;
                }

                .login-info-section {
                    background: #fff;
                    border-radius: 8px;
                    padding: 25px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .login-info-section h3 {
                    font-size: 1.2rem;
                    color: #333;
                    margin-bottom: 20px;
                }
                .login-info-list {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                .login-info-item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 12px 0;
                    border-bottom: 1px solid #eee;
                    font-size: 0.95rem;
                    color: #555;
                }
                .login-info-item:last-child {
                    border-bottom: none;
                }
                .login-info-item .icon-text {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .login-info-item svg {
                    color: #800020; /* Burgundy */
                }
                .login-info-item .arrow-icon {
                    color: #888;
                }

                .login-bottom-cards {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                }

                .login-card {
                    background-color: #800020; /* Burgundy */
                    color: white;
                    padding: 25px;
                    border-radius: 8px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                    position: relative; /* For the graphic */
                    overflow: hidden;
                    min-height: 180px; /* Ensure sufficient height */
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }
                .login-card h4 {
                    font-size: 1.2rem;
                    margin-top: 0;
                    margin-bottom: 15px;
                }
                .login-card p {
                    font-size: 0.9rem;
                    line-height: 1.5;
                    margin-bottom: 20px;
                    flex-grow: 1; /* Allow description to take space */
                }
                .login-card button {
                    background-color: white;
                    color: #800020;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: background-color 0.3s ease, transform 0.2s ease;
                    align-self: flex-start; /* Align button to start */
                }
                .login-card button:hover {
                    background-color: #f0f0f0;
                    transform: translateY(-2px);
                }

                .login-card-graphic {
                    position: absolute;
                    bottom: -20px;
                    right: -20px;
                    width: 150px;
                    height: 150px;
                    background-color: rgba(255, 255, 255, 0.1); /* Slightly transparent white */
                    border-radius: 50%; /* Circle shape */
                    opacity: 0.8;
                    display: flex;
                    align-items: flex-end;
                    justify-content: flex-end;
                }
                .login-card-graphic.left .graphic-inner {
                    width: 80px;
                    height: 120px;
                    background-color: #e64a19; /* Orange for the phone */
                    border-radius: 10px;
                    margin-right: 15px;
                    margin-bottom: 5px;
                }
                .login-card-graphic.right .graphic-inner {
                    width: 100px;
                    height: 100px;
                    background-color: #e64a19; /* Orange for the pie chart */
                    border-radius: 50%;
                    margin-right: 10px;
                    margin-bottom: 10px;
                }
                /* Simulating the chart slices - very basic */
                .login-card-graphic.right .graphic-inner::before {
                    content: '';
                    position: absolute;
                    width: 50%;
                    height: 50%;
                    background-color: #ffcc80; /* Lighter orange */
                    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 50%); /* Simplified slice */
                    transform-origin: top left;
                    transform: rotate(-30deg);
                }
                .login-card-graphic.right .graphic-inner::after {
                    content: '';
                    position: absolute;
                    width: 50%;
                    height: 50%;
                    background-color: #ffd1d1; /* Even lighter */
                    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 50%);
                    transform-origin: top left;
                    transform: rotate(60deg);
                }

                /* Responsive Adjustments */
                @media (max-width: 1024px) {
                    .login-main-content {
                        flex-direction: column;
                        align-items: center;
                        padding: 20px;
                    }
                    .login-left-panel, .login-right-panel {
                        max-width: 100%;
                        width: 100%;
                    }
                    .login-right-panel {
                        min-width: unset;
                    }
                    .login-info-grid, .login-bottom-cards {
                        grid-template-columns: 1fr;
                    }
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
                    .login-button-group {
                        margin-left: 0;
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

                @media (max-width: 768px) {
                    .login-header {
                        padding: 10px 15px;
                    }
                    .login-main-content {
                        padding: 15px;
                    }
                    .login-left-panel, .login-info-section, .login-card {
                        padding: 20px;
                    }
                    .login-details-title {
                        font-size: 1.3rem;
                    }
                    .login-top-banner h2 {
                        font-size: 1.5rem;
                    }
                    .login-banner-image {
                        width: 100px;
                        height: 70px;
                    }
                        .footer-content {
                        flex-direction: column;
                        align-items: center;
                    }
                    .footer-section {
                        margin-bottom: 1.5rem;
                    }
                }
            `}</style>

            <header className="login-header">
                <div className="login-header-left">
                    <div className="login-logo-tagline">
                        <span>Your</span>
                        <span>Story</span>
                        <span>Matters</span>
                    </div>
                    {/* Replace with actual Absa logo image */}
                    <div className="login-absa-logo"></div>
                    <span style={{ marginLeft: '10px', fontSize: '14px', fontWeight: 'bold', color: '#4a4a4a' }}>Absa Online Banking</span>
                </div>
                <div className="login-header-right">
                    <a href="#" className="login-top-nav-link">
                        {QuestionMarkCircleIcon} Get help with Online Banking
                    </a>
                    <a href="#" className="login-top-nav-link">
                        {PhoneIcon} Contact us
                    </a>
                    <div className="login-lang-select">
                        <select>
                            <option value="en">Afrikaans</option>
                            <option value="af" selected>English</option>
                        </select>
                    </div>
                    <div className="login-button-group">
                        <button className="active-btn">Login</button>
                        <button>Register</button>
                    </div>
                </div>
            </header>

            <main className="login-main-content">
                {/* Left Panel: Login Details */}
                {/* Left Panel: Login Details */}
                <div className="login-left-panel">
                    <div className="login-header-area">
                        <div className="login-icon-box">
                            {UserIcon}
                        </div>
                        <h2 className="login-details-title">Login details</h2>
                    </div>

                    <div className="login-virtual-keyboard">
                        Turn on virtual keyboard {KeyboardIcon}
                    </div>

                    <p className="login-warning-text">Never share your login details with anyone</p>

                    <div className="login-form-group">
                        <label htmlFor="access-account-number">Access account number</label>
                        <input type="text" id="access-account-number" />
                        <p className="login-disclaimer">Account number used when you registered for Online Banking</p>
                    </div>

                    <div className="login-form-group">
                        <label htmlFor="pin-input">PIN</label>
                        <input type="password" id="pin-input" />
                    </div>

                    <div className="login-form-group">
                        <label htmlFor="user-number-input">User Number</label>
                        <input type="text" id="user-number-input" />
                    </div>

                    <div className="login-form-buttons">
                        <button className="login-next-btn" onClick={handleLoginSubmit} >Next</button>
                        <button className="login-forgot-pin-btn">Forgot PIN?</button>
                    </div>
                </div>


                {/* Right Panel */}
                <div className="login-right-panel">
                    {/* Top Banner */}
                    <div className="login-top-banner">
                        <div>
                            <h2>Absa Online login has a new look!</h2>
                            <p>But don't worry, it still works the same way.</p>
                        </div>
                        {/* Placeholder for banner image (orange section with lines) */}
                        <div className="login-banner-image">
                            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="8" y1="12" x2="16" y2="12"></line>
                                <line x1="8" y1="16" x2="16" y2="16"></line>
                                <line x1="8" y1="8" x2="12" y2="8"></line>
                            </svg>
                        </div>
                    </div>

                    {/* Info Grid */}
                    <div className="login-info-grid">
                        <div className="login-info-section">
                            <h3>Security centre</h3>
                            <ul className="login-info-list">
                                <li className="login-info-item">
                                    <span className="icon-text">{LockIcon} Security measures and enhancements</span>
                                    <span className="arrow-icon">&gt;</span>
                                </li>
                                <li className="login-info-item">
                                    <span className="icon-text">{LightbulbIcon} Latest scams and schemes</span>
                                    <span className="arrow-icon">&gt;</span>
                                </li>
                                <li className="login-info-item">
                                    <span className="icon-text">{ShoppingBagIcon} Shop online with ease</span>
                                    <span className="arrow-icon">&gt;</span>
                                </li>
                            </ul>
                        </div>

                        <div className="login-info-section">
                            <h3>Useful information</h3>
                            <ul className="login-info-list">
                                <li className="login-info-item">
                                    <span className="icon-text">{LandmarkIcon} Grandmark International Pty Ltd</span>
                                    <span className="arrow-icon">&gt;</span>
                                </li>
                                <li className="login-info-item">
                                    <span className="icon-text">{CreditCardIcon} Explore more ways to do your banking</span>
                                    <span className="arrow-icon">&gt;</span>
                                </li>
                                <li className="login-info-item">
                                    <span className="icon-text">{PlusCircleIcon} 2025 Benefits and Pricing</span>
                                    <span className="arrow-icon">&gt;</span>
                                </li>
                                <li className="login-info-item">
                                    <span className="icon-text">{CalendarIcon} Next planned maintenance</span>
                                    <span className="arrow-icon">&gt;</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Cards */}
                    <div className="login-bottom-cards">
                        <div className="login-card">
                            <h4>#ProtectYourKeysToTheSafe</h4>
                            <p>Keep your PINs, passwords and transaction verifications safe.</p>
                            <button>Learn more</button>
                            <div className="login-card-graphic left">
                                <div className="graphic-inner"></div> {/* Simulating the phone graphic */}
                            </div>
                        </div>

                        <div className="login-card">
                            <h4>2025 benefits and pricing</h4>
                            <p>Free Rewards, better banking and more value.</p>
                            <button>Learn more</button>
                            <div className="login-card-graphic right">
                                <div className="graphic-inner"></div> {/* Simulating the pie chart graphic */}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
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
        </div>
    );
}