import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChatBubbleOvalLeftEllipsisIcon } from '@heroicons/react/24/solid';

// SVG Icons
const CheckIcon = (
  <svg
    className="w-12 h-12"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const LightningIcon = (
  <svg
    className="w-12 h-12"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M13 10V3L4 14h7v7l9-11h-7z"
    />
  </svg>
);

const ChatIcon = (
  <svg
    className="w-12 h-12"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
    />
  </svg>
);

const BookIcon = (
  <svg
    className="w-12 h-12"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
    />
  </svg>
);

const HelpIcon = (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const ContactIcon = (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MenuIcon = (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);

const ChevronIcon = (
  <svg
    className="w-4 h-4 ml-1"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M9 5l7 7-7 7"
    />
  </svg>
);

const CloseIcon = (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

const BenefitItem = ({ icon, title, description, link }) => (
  <div className="benefit-card">
    {icon}
    <h3 className="text-lg font-bold mb-4 text-gray-800">{title}</h3>
    <p className="text-gray-600 mb-4">{description}</p>
    <a
      href={link}
      className="inline-flex items-center font-bold text-orange-500 hover:text-orange-600"
    >
      Learn More {ChevronIcon}
    </a>
  </div>
);

// ImageSlider Component
const ImageSlider = ({ images, interval = 5000 }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="image-slider-container">
      {images.map((image, index) => (
        <div
          key={index}
          className={`image-slide ${index === currentImageIndex ? "active" : ""}`}
          style={{ backgroundImage: `url(${image})` }}
        ></div>
      ))}
    </div>
  );
};

export default function LandingPage() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");

  // Image Slider Images
  const heroSliderImages = [
    "https://images.pexels.com/photos/315938/pexels-photo-315938.jpeg?cs=srgb&dl=pexels-pixabay-315938.jpg&fm=jpg",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVzaW5lc3MlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww",
  ];

  const handleLoginClick = (e) => {
    e.preventDefault();
    navigate("/login");
  };

  const handleRegisterClick = (e) => {
    e.preventDefault();
    navigate("/register");
  };

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const toggleChatbot = () => {
    setChatbotOpen(!chatbotOpen);
    if (!chatbotOpen) {
      setTimeout(() => document.getElementById("chat-input")?.focus(), 0);
    }
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = { type: "user", text: chatInput };
    setChatMessages([...chatMessages, userMessage]);
    setChatInput("");

    setTimeout(() => {
      const botResponse = getBotResponse(chatInput);
      setChatMessages((prev) => [...prev, { type: "bot", text: botResponse }]);
      const chatMessagesDiv = document.getElementById("chat-messages");
      if (chatMessagesDiv) {
        chatMessagesDiv.scrollTop = chatMessagesDiv.scrollHeight;
      }
    }, 500);
  };

  const getBotResponse = (message) => {
    const lowerMessage = message.toLowerCase();
    if (lowerMessage.includes("loan")) {
      return "To apply for a loan, you'll need to provide your business registration documents, financial statements, and bank statements. Would you like to start an application?";
    } else if (lowerMessage.includes("document")) {
      return "Required documents include: Business registration, 6 months of bank statements, financial statements, and tax clearance certificate. Need help with a specific document?";
    } else if (lowerMessage.includes("qualify")) {
      return "Loan qualification depends on factors like business age (min. 2 years), annual revenue, and credit score. Would you like to check your eligibility?";
    } else if (lowerMessage.includes("time") || lowerMessage.includes("long")) {
      return "The loan application process typically takes 2-3 business days. Once approved, funds are disbursed within 24 hours.";
    } else {
      return "I'm here to help with your SME loan queries. You can ask about application requirements, qualification criteria, or documentation needed.";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <style>{`
        :root {
          --absa-maroon: #990000;
          --absa-dark-maroon: #660000;
          --absa-light-maroon: #cc3333;
          --absa-gray-light: #f9fafb;
          --absa-gray-medium: #f3f4f6;
          --absa-gray-dark: #e5e7eb;
          --absa-text-primary: #1f2937;
          --absa-text-secondary: #4b5563;
          --absa-border-color: #d1d5db;
        }

        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #fff;
        }

        .login-header {
          background: #fff;
          padding: 10px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          border-bottom: 1px solid #e0e0e0;
          position: sticky;
          top: 0;
          z-index: 1000;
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
        }

        .login-absa-logo {
          height: 40px;
          width: 80px;
          background-image: url('https://tse1.mm.bing.net/th/id/OIP.XUskqKciWn_f90bwI07eowHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3');
          background-size: contain;
          background-repeat: no-repeat;
          background-position: center;
          margin-left: -23px;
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
          width: 16px;
          height: 16px;
        }

        .login-nav-links {
          display: flex;
          gap: 20px;
        }
        .login-nav-links a {
          text-decoration: none;
          color: #555;
          font-size: 13px;
          font-weight: 500;
          transition: color 0.3s ease;
        }
        .login-nav-links a:hover {
          color: #800020;
        }

        .login-button-group {
          display: flex;
          gap: 10px;
          margin-left: 20px;
        }

        .login-button-group button,
        .login-button-group a {
          border: 1px solid #ccc;
          background-color: #f8f8f8;
          padding: 8px 15px;
          border-radius: 4px;
          font-size: 13px;
          cursor: pointer;
          transition: background-color 0.3s ease, border-color 0.3s ease;
          text-decoration: none;
          color: #555;
          display: inline-flex;
          align-items: center;
        }
        .login-button-group a:hover,
        .login-button-group button:hover {
          background-color: #eee;
        }
        .login-button-group .active-btn {
          background-color: #800020;
          color: white;
          border-color: #800020;
        }
        .login-button-group .active-btn:hover {
          background-color: #600018;
        }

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

        .mobile-menu-button {
          display: none;
          color: #555;
        }
        .mobile-menu {
          display: none;
          background: #fff;
          padding: 10px 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .mobile-menu a {
          display: block;
          padding: 8px 0;
          color: #555;
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .mobile-menu a:hover {
          color: #800020;
        }
        .mobile-menu a.login-link {
          background-color: #800020;
          color: white;
          border-radius: 4px;
          padding: 8px 15px;
          margin-top: 8px;
          text-align: center;
        }
        .mobile-menu a.login-link:hover {
          background-color: #600018;
        }

        .hero-section-abs {
          position: relative;
          width: 100%;
          margin: 0;
          height: 600px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          text-align: right;
        }

        .image-slider-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .image-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transition: opacity 1s ease-in-out;
        }

        .image-slide.active {
          opacity: 1;
        }

        .hero-overlay-abs {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.4);
          z-index: 2;
        }

        .hero-content-abs {
          position: relative;
          z-index: 3;
          padding-right: 10%;
          color: white;
          max-width: 50%;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .hero-content-abs h1 {
          font-size: 3rem;
          font-weight: bold;
          margin-bottom: 1rem;
          max-width: 500px;
        }

        .hero-content-abs p {
          font-size: 1.5rem;
          margin-bottom: 2rem;
          max-width: 500px;
        }

        .hero-content-abs .btn-orange {
          background-color: #ff5722;
          color: white;
          padding: 1rem 2rem;
          border-radius: 0.5rem;
          font-size: 1.125rem;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 0.3s ease;
        }

        .hero-content-abs .btn-orange:hover {
          background-color: #e64a19;
        }

        .benefits-section {
          padding: 5rem 2.5rem;
          background-color: white;
        }
        .benefits-section h2 {
          font-size: 1.875rem;
          font-weight: bold;
          text-align: center;
          margin-bottom: 3rem;
          color: #333;
        }
        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        .benefit-card {
          background: #fff;
          padding: 1.5rem;
          border-radius: 0.5rem;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .benefit-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .benefit-card svg {
          color: #800020;
          width: 3rem;
          height: 3rem;
          margin-bottom: 1rem;
        }
        .benefit-card h3 {
          font-size: 1.25rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: #333;
        }
        .benefit-card p {
          color: #555;
          margin-bottom: 1rem;
        }
        .benefit-card a {
          color: #ff5722;
          display: inline-flex;
          align-items: center;
          font-weight: bold;
        }
        .benefit-card a:hover {
          color: #e64a19;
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

        .chatbot-container {
          position: fixed;
          bottom: 100px;
          right: 20px;
          width: 350px;
          height: 450px;
          background-color: white;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          z-index: 1000;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .chatbot-header {
          background-color: #800020;
          color: white;
          padding: 15px;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 1.1em;
          font-weight: 600;
        }

        .chatbot-close-button {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          font-size: 1.2em;
          padding: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .chatbot-messages {
          flex-grow: 1;
          padding: 15px;
          overflow-y: auto;
          background-color: #f9fafb;
          border-bottom: 1px solid #e5e7eb;
        }

        .chat-message {
          margin-bottom: 10px;
          display: flex;
          max-width: 80%;
        }

        .chat-message.user {
          justify-content: flex-end;
          margin-left: auto;
        }

        .chat-message.bot {
          justify-content: flex-start;
          margin-right: auto;
        }

        .chat-message-text {
          padding: 10px 15px;
          border-radius: 18px;
          line-height: 1.4;
          font-size: 0.95em;
        }

        .chat-message.user .chat-message-text {
          background-color: #800020;
          color: white;
          border-bottom-right-radius: 2px;
        }

        .chat-message.bot .chat-message-text {
          background-color: #e5e7eb;
          color: #1f2937;
          border-bottom-left-radius: 2px;
        }

        .chatbot-input-form {
          padding: 15px;
          background-color: white;
          border-top: 1px solid #e5e7eb;
          display: flex;
          gap: 10px;
        }

        .chatbot-input-form input {
          flex-grow: 1;
          padding: 10px 15px;
          border: 1px solid #d1d5db;
          border-radius: 20px;
          font-size: 0.95em;
        }

        .chatbot-input-form input:focus {
          outline: none;
          border-color: #800020;
          box-shadow: 0 0 0 2px rgba(128, 0, 32, 0.2);
        }

        .chatbot-input-form button {
          background-color: #800020;
          color: white;
          border: none;
          border-radius: 20px;
          padding: 10px 20px;
          cursor: pointer;
          font-size: 0.95em;
          font-weight: 500;
          transition: background-color 0.3s ease;
        }

        .chatbot-input-form button:hover {
          background-color: #600018;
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
          .hero-section-abs {
            height: 400px;
          }
          .hero-content-abs h1 {
            font-size: 2.5rem;
          }
          .hero-content-abs p {
            font-size: 1.25rem;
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

          .chatbot-container {
            width: 300px;
            height: 400px;
            bottom: 80px;
            right: 15px;
          }
        }

        @media (max-width: 768px) {
          .login-header {
            padding: 10px 15px;
          }
          .header-logo-text {
            display: none;
          }
          .hero-section-abs {
            height: 350px;
          }
          .hero-content-abs {
            padding-right: 5%;
            align-items: center;
            text-align: center;
            max-width: 90%;
          }
          .hero-content-abs h1 {
            font-size: 2rem;
          }
          .hero-content-abs p {
            font-size: 1rem;
          }
          .benefits-section h2 {
            font-size: 1.5rem;
          }
          .benefit-card {
            padding: 1.25rem;
          }

          .chatbot-container {
            width: 90%;
            max-width: 350px;
            height: 70vh;
            bottom: 15px;
            right: 15px;
            left: 5%;
            transform: translateX(0%);
          }
        }
      `}</style>

      {/* Header */}
      <header className="login-header">
        <div className="login-header-left">
          <div className="login-logo-tagline">
            <span>Your</span>
            <span>Story</span>
            <span>Matters</span>
          </div>
          <div className="login-absa-logo"></div>
          <nav className="login-nav-links hidden md:flex ml-8">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Features</a>
            <a href="#">How it works</a>
            <a href="#">Education Hub</a>
            <a href="#">Credit Scoring</a>
            <a href="#">About Us</a>
            <a href="#">Contact Us</a>
          </nav>
        </div>
        <div className="login-header-right">
          <div className="login-button-group">
            <a href="#" onClick={handleLoginClick}>
              Login
            </a>
            <a href="#" onClick={handleRegisterClick}>
              Register
            </a>
          </div>
          <button
            className="mobile-menu-button md:hidden"
            onClick={toggleMobileMenu}
          >
            {MenuIcon}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu ${mobileMenuOpen ? "" : "hidden"} md:hidden`}
      >
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Features</a>
        <a href="#">How it works</a>
        <a href="#">Education Hub</a>
        <a href="#">Credit Scoring</a>
        <a href="#">About Us</a>
        <a href="#">Contact Us</a>
        <a href="#" onClick={handleLoginClick} className="login-link">
          Login
        </a>
        <a href="#" onClick={handleRegisterClick} className="login-link">
          Register
        </a>
      </div>

      {/* Hero Section with Image Slider */}
      <section className="hero-section-abs">
        <ImageSlider images={heroSliderImages} />
        <div className="hero-overlay-abs"></div>
        <div className="hero-content-abs">
          <h1 className="text-white text-5xl font-bold mb-4">
            Empowering SMEs with Fast, Accessible Loans
          </h1>
          <p className="text-white text-2xl mb-8">
            ABSA's Digital SME Loan Platform: Simplifying Financing for South
            Africa's Entrepreneurs
          </p>
          <a
            href="https://cib.absa.africa/home/insights-and-events/accelerating-transformative-infrastructure-development-for-long-term-impact/"
            className="btn-orange"
          >
            Find out more
          </a>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Key Benefits</h2>
          <div className="benefits-grid">
            <BenefitItem
              icon={CheckIcon}
              title="Streamlined Application"
              description="Quick and easy digital loan application process with minimal paperwork."
              link="#"
            />
            <BenefitItem
              icon={LightningIcon}
              title="AI-Powered Credit Scoring"
              description="Advanced algorithms for fair and comprehensive credit assessment."
              link="#"
            />
            <BenefitItem
              icon={ChatIcon}
              title="24/7 Digital Assistant"
              description="Get instant answers to your questions anytime with our AI chatbot."
              link="#"
            />
            <BenefitItem
              icon={BookIcon}
              title="Financial Education"
              description="Access educational resources to improve your business finance knowledge."
              link="#"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <h4>About ABSA</h4>
            <ul>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">Media Centre</a>
              </li>
              <li>
                <a href="#">Investor Relations</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Products</h4>
            <ul>
              <li>
                <a href="#">Business Loans</a>
              </li>
              <li>
                <a href="#">Banking Solutions</a>
              </li>
              <li>
                <a href="#">Insurance</a>
              </li>
              <li>
                <a href="#">Investments</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li>
                <a href="#">Help Centre</a>
              </li>
              <li>
                <a href="#">Contact Us</a>
              </li>
              <li>
                <a href="#">Security Centre</a>
              </li>
              <li>
                <a href="#">Report Fraud</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms of Service</a>
              </li>
              <li>
                <a href="#">POPI Act</a>
              </li>
              <li>
                <a href="#">Disclaimers</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-6 pt-4 text-center">
          <p>© 2025 ABSA Bank. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating Chat Button */}
      <button
        onClick={toggleChatbot}
        className="hover:bg-[#a8324a] text-white p-3 rounded-full shadow-lg transition-all z-50"
        style={{
          position: "fixed",
          width: "50px",
          height: "50px",
          bottom: "30px",
          right: "30px",
          border: "none",
          outline: "none",
          backgroundColor: "#800020",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ChatBubbleOvalLeftEllipsisIcon
          className="w-8 h-8"
          style={{
            color: "white",
            filter: "drop-shadow(0 2px 6px rgba(128,0,32,0.18))",
          }}
        />
      </button>

      {/* Chatbot Window */}
      {chatbotOpen && (
        <div className="chatbot-container">
          <div className="chatbot-header">
            <span>ABSA SME Chatbot</span>
            <button className="chatbot-close-button" onClick={toggleChatbot}>
              {CloseIcon}
            </button>
          </div>
          <div id="chat-messages" className="chatbot-messages">
            {chatMessages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.type}`}>
                <div className="chat-message-text">{msg.text}</div>
              </div>
            ))}
          </div>
          <form className="chatbot-input-form" onSubmit={handleChatSubmit}>
            <input
              type="text"
              id="chat-input"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask a question..."
              autoComplete="off"
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
    </div>
  );
}