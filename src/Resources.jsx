import React from 'react';
import {BookUser,FileText,Landmark,Megaphone,Video,Calculator,PlayCircle,Wrench,FileX,ArrowRight,Bell,User,MessageSquare} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// SVG Icons (Import BellIcon and UserCircleIcon)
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

const Navbar = () => {
  const navigate = useNavigate();

  return (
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
        <a href="/documents">Documents</a>
        <a href="/payments">Payments</a>
        <a href="/resources" className="active" onClick={() => navigate('/resources')}>Resources</a>
      </nav>
      <div className="dashboard-header-right">
        <button className="icon-btn">{BellIcon}</button> 
        <div className="dashboard-user-info">
          {UserCircleIcon} Network Navigators 
        </div>
      </div>
    </header>
  );
};


const resourceCategories = [
  {
    title: 'Business Planning',
    icon: <Landmark className="w-5 h-5 text-gray-600" />,
    description: 'Strategic resources to help you plan for growth and success.',
    links: [
      { name: 'Business Plan Template', icon: <FileText size={18} className="text-[#800020]" /> },
      { name: 'SWOT Analysis Guide', icon: <FileText size={18} className="text-[#800020]" /> },
      { name: 'Strategic Planning Video', icon: <Video size={18} className="text-[#800020]" /> },
    ],
  },
  {
    title: 'Financial Management',
    icon: <Calculator className="w-5 h-5 text-gray-600" />,
    description: 'Tools and guides to help manage your business finances effectively.',
    links: [
      { name: 'Cash Flow Template', icon: <FileText size={18} className="text-[#800020]" /> },
      { name: 'Tax Planning Guide', icon: <FileText size={18} className="text-[#800020]" /> },
      { name: 'ROI Calculator', icon: <Calculator size={18} className="text-[#800020]" /> },
    ],
  },
  {
    title: 'Marketing & Sales',
    icon: <Megaphone className="w-5 h-5 text-gray-600" />,
    description: 'Resources to help you attract customers and grow your business.',
    links: [
      { name: 'Digital Marketing Guide', icon: <FileText size={18} className="text-[#800020]" /> },
      { name: 'Sales Strategy Template', icon: <FileText size={18} className="text-[#800020]" /> },
      { name: 'Customer Acquisition Webinar', icon: <Video size={18} className="text-[#800020]" /> },
    ],
  },
];

const featuredResources = [
  {
    icon: <PlayCircle size={32} className="text-[#800020]" />,
    title: 'SME Growth Strategies',
    description: 'Learn effective strategies for scaling your business sustainably.',
    tags: [
      { text: 'Webinar', bg: 'bg-red-100', text_color: '#800020' },
      { text: '45 min', bg: 'bg-gray-200', text_color: 'text-gray-800' },
    ],
  },
  {
    icon: <Wrench size={32} className="text-[#800020]" />,
    title: 'Cash Flow Management Guide',
    description: 'Essential strategies for maintaining healthy business cash flow.',
    tags: [
      { text: 'Guide', bg: 'bg-blue-100', text_color: 'text-blue-800' },
      { text: '24 pages', bg: 'bg-gray-200', text_color: 'text-gray-800' },
    ],
  },
  {
    icon: <Calculator size={32} className="text-[#800020]" />,
    title: 'Business Loan Calculator',
    description: 'Interactive tool to plan your loan repayments and budget effectively.',
    tags: [
      { text: 'Tool', bg: 'bg-green-100', text_color: 'text-green-800' },
      { text: 'Interactive', bg: 'bg-gray-200', text_color: 'text-gray-800' },
    ],
  },
  {
    icon: <FileX size={32} className="text-[#800020]" />,
    title: 'Financial Projection Template',
    description: 'Excel template to forecast your business financials.',
    tags: [
      { text: 'Template', bg: 'bg-purple-100', text_color: 'text-purple-800' },
      { text: 'Excel file', bg: 'bg-gray-200', text_color: 'text-gray-800' },
    ],
  },
];

const upcomingWebinars = [
  { topic: 'Tax Planning for SMEs', date: 'Apr 05, 2025', time: '10:00 AM', speaker: 'Sarah Ndlovu, Tax Specialist' },
  { topic: 'Digital Marketing Essentials', date: 'Apr 12, 2025', time: '02:00 PM', speaker: 'Michael Chen, Marketing Consultant' },
  { topic: 'Navigating Business Funding', date: 'Apr 20, 2025', time: '11:00 AM', speaker: 'Thabo Molefe, ABSA Business Banker' },
];

export default function Resources() {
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

          /* Header Styles (Copied from Dashboard) */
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
            background-image: url('/absa-logo.jpeg'); /* Assuming logo is in public folder */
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

          /* Hero Section */
          .resources-hero {
            background-color: #800020;
            color: white;
            border-radius: 8px;
            padding: 25px 30px;
            margin-bottom: 30px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            display: flex; /* Enable flex layout */
            justify-content: space-between; /* Space out content and button */
            align-items: center; /* Vertically align items */
          }

          .resources-hero-content {
            display: flex;
            flex-direction: column;
            gap: 15px;
          }

          .resources-hero-content h1 {
            font-size: 2rem;
            margin: 0;
            font-weight: bold;
          }

          .resources-hero-content p {
            font-size: 1rem;
            color: #f0f0f0;
            margin: 0;
          }

          .resources-hero-button {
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

          .resources-hero-button:hover {
            background-color: #f0f0f0;
            transform: translateY(-2px);
          }

          /* Resource Categories */
          .resource-categories-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 30px;
            margin-bottom: 30px;
          }

          .resource-category-card {
            background: #fff;
            border-radius: 8px;
            padding: 25px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }

          .resource-category-card-header {
            display: flex;
            align-items: center;
            margin-bottom: 15px;
          }

          .resource-category-card-header svg {
            margin-right: 10px;
            color: #555;
          }

          .resource-category-card-header h3 {
            font-size: 1.2rem;
            margin: 0;
            color: #333;
            font-weight: bold;
          }

          .resource-category-card p {
            font-size: 0.95rem;
            color: #555;
            margin-bottom: 15px;
            flex-grow: 1;
          }

          .resource-category-card ul {
            list-style: none;
            padding: 0;
            margin: 0;
            margin-bottom: 20px;
          }

          .resource-category-card ul li {
            margin-bottom: 10px;
          }

          .resource-category-card ul li a {
            display: flex;
            align-items: center;
            text-decoration: none;
            color: #555;
            transition: color 0.3s ease;
            font-weight: medium;
          }

          .resource-category-card ul li a svg {
            margin-right: 10px;
            color: #800020;
          }

          .resource-category-card .view-all-link {
            color: #800020;
            text-decoration: none;
            font-weight: bold;
            display: flex;
            align-items: center;
            gap: 5px;
          }

          .resource-category-card .view-all-link:hover {
            text-decoration: underline;
          }

          /* Featured Resources */
          .featured-resources-section h2 {
            font-size: 1.5rem;
            margin-top: 0;
            margin-bottom: 10px;
            color: #333;
            font-weight: bold;
          }

          .featured-resources-section .section-divider {
            width: 30px;
            height: 2px;
            background-color: #800020;
            margin-bottom: 20px;
          }

          .featured-resources-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 30px;
            margin-bottom: 30px;
          }

          .featured-resource-card {
            background: #fff;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            overflow: hidden;
            display: flex;
            flex-direction: column;
          }

          .featured-resource-card-icon-bg {
            background-color: #f8f8f8;
            padding: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
            border-bottom: 1px solid #eee;
          }

          .featured-resource-card-icon-bg svg {
            color: #800020;
          }

          .featured-resource-card-content {
            padding: 20px;
            flex-grow: 1;
            display: flex;
            flex-direction: column;
          }

          .featured-resource-card-content h3 {
            font-size: 1.1rem;
            margin-top: 0;
            margin-bottom: 10px;
            color: #333;
            font-weight: bold;
          }

          .featured-resource-card-content p {
            font-size: 0.9rem;
            color: #555; /* Changed back to gray for main text */
            margin-bottom: 5px;
            flex-grow: 1;
          }

          .featured-resource-card-footer {
            display: flex;
            align-items: center;
            gap: 8px;
            padding-top: 15px;
            border-top: 1px solid #eee;
          }

          .featured-resource-card-footer span {
            background-color: #e0e0e0;
            color: #555;
            font-size: 0.8rem;
            font-weight: bold;
            padding: 5px 10px;
            border-radius: 4px;
          }

          /* Upcoming Webinars */
          .upcoming-webinars-section h2 {
            font-size: 1.5rem;
            margin-top: 0;
            margin-bottom: 10px;
            color: #333;
            font-weight: bold;
          }

          .upcoming-webinars-section .section-divider {
            width: 30px;
            height: 2px;
            background-color: #800020;
            margin-bottom: 20px;
          }

          .upcoming-webinars-table-container {
            background: #fff;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            overflow-x: auto;
          }

          .upcoming-webinars-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.9rem;
          }

          .upcoming-webinars-table th, .upcoming-webinars-table td {
            padding: 12px 15px;
            text-align: left;
            border-bottom: 1px solid #eee;
          }

          .upcoming-webinars-table th {
            background-color: #f8f8f8;
            font-weight: bold;
            color: #555;
            text-transform: uppercase;
          }

          .upcoming-webinars-table tbody tr:last-child td {
            border-bottom: none;
          }

          .upcoming-webinars-table .register-link {
            color: #800020;
            text-decoration: none;
            font-weight: bold;
          }

          .upcoming-webinars-table .register-link:hover {
            text-decoration: underline;
          }

          /* Expert Advice Section */
          .expert-advice-section {
            padding: 30px 0;
            margin-bottom: 30px;
          }

          .expert-advice-section h2 {
            font-size: 1.5rem;
            margin-top: 0;
            margin-bottom: 10px;
            color: #333;
            font-weight: bold;
          }

          .expert-advice-section .section-divider {
            width: 30px;
            height: 2px;
            background-color: #800020;
            margin-bottom: 20px;
          }

          .expert-advice-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
          }

          .expert-advice-card {
            background-color: #fff;
            border-radius: 8px;
            padding: 20px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            display: flex;
            align-items: center;
            gap: 15px;
          }

          .expert-advice-card svg {
            width: 40px;
            height: 40px;
            color: #800020;
          }

          .expert-advice-card-content {
            h3 {
              font-size: 1.1rem;
              margin-top: 0;
              margin-bottom: 5px;
              color: #333;
              font-weight: bold;
            }
            p {
              font-size: 0.9rem;
              color: #555; /* Main text is gray */
              margin: 0;
              margin-bottom: 5px;
            }
            .author {
              font-size: 0.8rem; /* Slightly smaller font for author */
              color: #555;
              margin-bottom: 10px;
              font-style: italic;
            }
            a {
              color: #800020; /* Burgundy link color */
              text-decoration: none;
              font-weight: bold;
              font-size: 0.85rem;
              display: flex;
              align-items: center;
              gap: 3px; /* Space for the arrow */
            }
            a:hover {
              text-decoration: underline;
            }
          }

          /* Personalized Support Section */
          .personalized-support-section {
            padding: 30px 0;
            background-color: #f8f8f8;
            border-radius: 8px;
            padding: 30px;
            margin-bottom: 30px;
          }

          .personalized-support-section h2 {
            font-size: 1.5rem;
            margin-top: 0;
            margin-bottom: 15px;
            color: #333;
            font-weight: bold;
          }

          .personalized-support-section p {
            font-size: 1rem;
            color: #555;
            margin-bottom: 20px;
          }

          .personalized-support-button {
            background-color: #800020;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            font-weight: bold;
            cursor: pointer;
            transition: background-color 0.3s ease;
          }

          .personalized-support-button:hover {
            background-color: #600015;
          }

          /* Responsive Adjustments (Copied from Dashboard - adjust as needed for this layout) */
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
            .resource-categories-grid, .featured-resources-grid, .expert-advice-grid {
              grid-template-columns: 1fr; /* Stack columns on smaller screens */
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
            .resources-hero {
              padding: 20px;
              flex-direction: column; /* Stack on smaller screens */
              align-items: flex-start;
            }
            .resources-hero-content {
              align-items: flex-start;
            }
            .resources-hero button {
              width: 100%;
              margin-top: 15px;
              justify-content: center;
            }
            .resource-category-card, .featured-resource-card, .upcoming-webinars-table-container, .expert-advice-card {
              padding: 20px;
            }
            .upcoming-webinars-table th, .upcoming-webinars-table td {
              padding: 8px 10px;
              font-size: 0.85rem;
            }
            .personalized-support-section {
              padding: 20px;
              text-align: center;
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
        `}
      </style>

      <Navbar />

      <main className="dashboard-main-content">
        {/* --- Hero --- */}
        <section className="resources-hero">
          <div className="resources-hero-content">
            <h1 className="text-4xl font-bold mb-2">Business Resources</h1>
            <p className="text-lg text-gray-200">Access guides, tools, and expert advice to grow your business.</p>
          </div>
          <button className="resources-hero-button">
            <BookUser className="w-5 h-5 mr-2" />
            Book Consultation
          </button>
        </section>

        {/* --- Resource Categories --- */}
        <section className="resource-categories-grid">
          {resourceCategories.map((category, index) => (
            <div key={index} className="resource-category-card">
              <div className="resource-category-card-header">
                {category.icon}
                <h3>{category.title}</h3>
              </div>
              <p>{category.description}</p>
              <ul>
                {category.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="flex items-center text-gray-700 hover:text-[#800020] transition duration-300">
                      {link.icon}
                      <span className="ml-3 font-medium">{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a href="#" className="view-all-link">
                View all resources <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </section>

        {/* --- Featured Resources --- */}
        <section className="featured-resources-section">
          <h2>Featured Resources</h2>
          <div className="section-divider"></div>
          <div className="featured-resources-grid">
            {featuredResources.map((resource, index) => (
              <div key={index} className="featured-resource-card">
                <div className="featured-resource-card-icon-bg">
                  <div className="bg-gray-200 rounded-full p-4">
                    {resource.icon}
                  </div>
                </div>
                <div className="featured-resource-card-content">
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                  <div className="featured-resource-card-footer">
                    {resource.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className={`${tag.bg} ${tag.text_color}`}>
                        {tag.text}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- Webinars --- */}
        <section className="upcoming-webinars-section">
          <h2>Upcoming Webinars</h2>
          <div className="section-divider"></div>
          <div className="upcoming-webinars-table-container">
            <table className="upcoming-webinars-table">
              <thead>
                <tr>
                  <th>Topic</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Speaker</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {upcomingWebinars.map((webinar, index) => (
                  <tr key={index}>
                    <td>{webinar.topic}</td>
                    <td>{webinar.date}</td>
                    <td>{webinar.time}</td>
                    <td>{webinar.speaker}</td>
                    <td>
                      <a href="#" className="register-link">Register</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* --- Expert Advice Section --- */}
        <section className="expert-advice-section">
          <h2>Expert Advice</h2>
          <div className="section-divider"></div>
          <div className="expert-advice-grid">
            <div className="expert-advice-card">
              <User className="text-[#800020]" />
              <div className="expert-advice-card-content">
                <h3>5 Ways to Improve Your Business Credit Score</h3>
                <p>Building a strong credit profile is essential for accessing better financing options for your business.</p>
                <p className="author">By Lerato Khumalo, Financial Advisor</p>
                <a href="#" className="view-all-link">
                  Read article <ArrowRight size={16} />
                </a>
              </div>
            </div>
            <div className="expert-advice-card">
              <MessageSquare className="text-[#800020]" />
              <div className="expert-advice-card-content">
                <h3>Digitizing Your Small Business: A Step-by-Step Guide</h3>
                <p>Learn how to leverage technology to streamline operations and reach more customers.</p>
                <p className="author">By Priya Naidoo, Digital Transformation Consultant</p>
                <a href="#" className="view-all-link">
                  Read article <ArrowRight size={1} />
                </a>
              </div>
            </div>
            {/* You can add more expert advice cards here */}
          </div>
        </section>

        {/* --- Personalized Support Section --- */}
        <section className="personalized-support-section">
          <h2>Need Personalized Support?</h2>
          <p>Our team is here to provide you with the assistance you need to navigate your business journey. Whether you need help with your application, understanding resources, or something else, we're just a click away.</p>
          <button className="personalized-support-button">Book a Consultation</button>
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