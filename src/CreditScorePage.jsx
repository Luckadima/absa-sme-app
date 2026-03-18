import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line } from 'recharts';

// --- SVG Icons from Dashboard ---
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

const ArrowRightIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
);

const LineChartIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>
);

const CreditScorePage = () => {
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [smeCreditScores, setSmeCreditScores] = useState([]);
    const [currentScoreIndex, setCurrentScoreIndex] = useState(0);
    const [displayedScore, setDisplayedScore] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('credit-score');
    const [benchmarks, setBenchmarks] = useState({ industryAvg: 0, excellenceStd: 0 });

    // Form data for model inputs with specific values
    const [formData, setFormData] = useState({
        annualRevenue: '',
        timeInBusiness: '',
        loanHistory: '',
        industry: 'Technology Solutions',
        existingDebt: '',
        creditUtilization: ''
    });

    // Fetch credit scores and calculate benchmarks
    useEffect(() => {
        const fetchScores = async () => {
            try {
                const response = await fetch('http://127.0.0.1:5000/get_credit_scores');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                if (data && Array.isArray(data.credit_scores) && data.credit_scores.length > 0) {
                    setSmeCreditScores(data.credit_scores);
                    const scores = data.credit_scores;
                    const industryAvg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
                    const excellenceStd = Math.round([...scores].sort((a, b) => b - a)[Math.floor(scores.length * 0.1)]);
                    setBenchmarks({ industryAvg, excellenceStd });
                    setLoading(false);
                } else {
                    setError("No credit scores found or invalid data format.");
                    setLoading(false);
                }
            } catch (err) {
                console.error("Failed to fetch credit scores:", err);
                setError("Failed to connect to the model. Please ensure the Flask backend is running.");
                setLoading(false);
            }
        };
        fetchScores();
    }, []);

    // Cycle through scores and update displayedScore and formData with 15-second interval
    useEffect(() => {
        let interval;
        if (smeCreditScores.length > 0) {
            const initialScore = smeCreditScores[0];
            setDisplayedScore(initialScore);
            updateFormData(initialScore);
            setCurrentScoreIndex(0);

            if (smeCreditScores.length > 1) {
                interval = setInterval(() => {
                    setCurrentScoreIndex(prevIndex => {
                        const nextIndex = (prevIndex + 1) % smeCreditScores.length;
                        const newScore = smeCreditScores[nextIndex];
                        setDisplayedScore(newScore);
                        updateFormData(newScore);
                        return nextIndex;
                    });
                }, 15000); // 15 seconds
            }
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [smeCreditScores]);

    // Update form data based on credit score with specific values
    const updateFormData = (score) => {
        let newData = {
            annualRevenue: '',
            timeInBusiness: '',
            loanHistory: '',
            industry: 'Technology Solutions',
            existingDebt: '',
            creditUtilization: ''
        };

        if (score >= 830) {
            newData = {
                annualRevenue: 'R1,345,436',
                timeInBusiness: '12',
                loanHistory: 'No defaults, 100% on-time payments',
                industry: 'Technology Solutions',
                existingDebt: 'R750,000',
                creditUtilization: '10'
            };
        } else if (score >= 790) {
            newData = {
                annualRevenue: 'R8,500,000',
                timeInBusiness: '8',
                loanHistory: 'One minor delay, no defaults',
                industry: 'Technology Solutions',
                existingDebt: 'R1,800,000',
                creditUtilization: '15'
            };
        } else if (score >= 740) {
            newData = {
                annualRevenue: 'R6,200,000',
                timeInBusiness: '6',
                loanHistory: 'Two minor delays, no defaults',
                industry: 'Technology Solutions',
                existingDebt: 'R2,300,000',
                creditUtilization: '20'
            };
        } else if (score >= 690) {
            newData = {
                annualRevenue: 'R3,800,000',
                timeInBusiness: '4',
                loanHistory: 'One default, some delays',
                industry: 'Technology Solutions',
                existingDebt: 'R3,200,000',
                creditUtilization: '30'
            };
        } else {
            newData = {
                annualRevenue: 'R1,500,000',
                timeInBusiness: '2',
                loanHistory: 'Multiple defaults, frequent delays',
                industry: 'Technology Solutions',
                existingDebt: 'R4,500,000',
                creditUtilization: '40'
            };
        }
        setFormData(newData);
    };

    const currentScore = displayedScore || 650;

    const getScoreColor = (score) => {
        if (score >= 800) return '#28a745';
        if (score >= 740) return '#32CD32';
        if (score >= 670) return '#ffc107';
        if (score >= 580) return '#FF9800';
        return '#F44336';
    };

    const getScoreFeedback = (score) => {
        if (score >= 800) return 'Excellent credit score. Highly likely to be approved for loans with favorable terms.';
        if (score >= 740) return 'Very good credit score. Strong chance of loan approval.';
        if (score >= 670) return 'Good credit score. Good chance of loan approval.';
        if (score >= 580) return 'Fair credit score. Loan approval might be possible with conditions.';
        return 'Poor credit score. Loan approval may be challenging. Consider improving financial health.';
    };

    // What-If Simulation State
    const [simulationInput, setSimulationInput] = useState({
        paymentHistory: 80,
        creditUtilization: 20,
        businessAge: 5,
        cashFlowStability: 70,
        industryRiskManagement: 60,
        existingDebt: 200000,
        loanHistory: 'Good',
        annualRevenue: 5000000
    });
    const [simulatedScore, setSimulatedScore] = useState(currentScore);

    const calculateSimulatedScore = () => {
        const { paymentHistory, creditUtilization, businessAge, cashFlowStability, industryRiskManagement, existingDebt, loanHistory, annualRevenue } = simulationInput;
        const baseScore = 300;
        const maxScore = 850;
        const weights = {
            paymentHistory: 35,
            creditUtilization: 30,
            businessAge: 10,
            cashFlowStability: 10,
            industryRiskManagement: 5,
            debtToRevenue: 5,
            loanHistory: 5
        };

        const paymentImpact = (paymentHistory / 100) * weights.paymentHistory;
        const utilizationImpact = (1 - (creditUtilization / 100)) * weights.creditUtilization;
        const ageImpact = (businessAge / 20) * weights.businessAge;
        const cashFlowImpact = (cashFlowStability / 100) * weights.cashFlowStability;
        const riskImpact = (industryRiskManagement / 100) * weights.industryRiskManagement;
        const debtToRevenue = existingDebt / (annualRevenue || 1) * 100;
        const debtImpact = Math.max(0, (1 - (debtToRevenue / 100)) * weights.debtToRevenue);
        const loanHistoryImpact = loanHistory === 'Good' ? 5 : loanHistory === 'Fair' ? 2.5 : 0;

        const totalImpact = paymentImpact + utilizationImpact + ageImpact + cashFlowImpact + riskImpact + debtImpact + loanHistoryImpact;
        const newScore = baseScore + (totalImpact / 100) * (maxScore - baseScore);

        if (paymentHistory < 50 || creditUtilization > 70 || debtToRevenue > 50 || loanHistory === 'Poor') {
            setSimulatedScore(Math.min(Math.max(Math.round(newScore * 0.9), 300), 850));
        } else {
            setSimulatedScore(Math.min(Math.max(Math.round(newScore), 300), 850));
        }
    };

    useEffect(() => {
        calculateSimulatedScore();
    }, [simulationInput]);

    const handleDashboardClick = () => { navigate('/dashboard'); };
    const handleApplicationsClick = () => { navigate('/view'); };
    const handleDocumentsClick = () => { navigate('/documents'); };

    // Benchmark tab specific logic
    const lowerIsBetter = ['Debt-to-Revenue Ratio (%)', 'Credit Utilization (%)'];
    const metricsData = [
        { metric: 'Credit Score', your: currentScore, industry: benchmarks.industryAvg, excellent: benchmarks.excellenceStd },
        { metric: 'Debt-to-Revenue Ratio (%)', your: 25, industry: 30, excellent: 10 },
        { metric: 'Payment History (%)', your: 85, industry: 80, excellent: 95 },
        { metric: 'Credit Utilization (%)', your: 20, industry: 25, excellent: 15 },
    ];

    const getComparisonText = (metric, your, industry, isLowerBetter) => {
        if (isLowerBetter) {
            if (your < industry) {
                return `Your ${metric} is ${your}%, which is better (lower) than the industry average of ${industry}%.`;
            } else {
                return `Your ${metric} is ${your}%, which is worse (higher) than the industry average of ${industry}%.`;
            }
        } else {
            if (your > industry) {
                return `Your ${metric} is ${your}%, which is better (higher) than the industry average of ${industry}%.`;
            } else {
                return `Your ${metric} is ${your}%, which is worse (lower) than the industry average of ${industry}%.`;
            }
        }
    };

    const strengths = metricsData.filter(m => lowerIsBetter.includes(m.metric) ? m.your < m.industry : m.your > m.industry);
    const improvements = metricsData.filter(m => lowerIsBetter.includes(m.metric) ? m.your > m.industry : m.your < m.industry);

    return (
        <div className="font-arial min-h-screen bg-gray-100 text-gray-800">
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes progress {
                    from { stroke-dasharray: 0 283; }
                    to { stroke-dasharray: ${(currentScore - 300) / (850 - 300) * 283} 283; }
                }
                .font-arial {
                    font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
                }
                .credit-score-header {
                    background: #fff;
                    padding: 12px 40px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                    border-bottom: 1px solid #e0e0e0;
                    animation: fadeIn 0.5s ease-out;
                }
                .credit-score-header-left {
                    display: flex;
                    align-items: center;
                    position: relative;
                }
                .credit-score-logo-tagline {
                    display: flex;
                    flex-direction: column;
                    font-weight: bold;
                    font-size: 10px;
                    line-height: 1.1;
                    color: #4a4a4a;
                    position: absolute;
                    right: 60px;
                    white-space: nowrap;
                    transition: transform 0.3s ease;
                }
                .credit-score-logo-tagline:hover {
                    transform: translateY(-2px);
                }
                .credit-score-absa-logo-img {
                    height: 35px;
                    width: 80px;
                    background-image: url('/absa-logo.jpeg');
                    background-size: contain;
                    background-repeat: no-repeat;
                    background-position: center;
                    margin-left: 10px;
                    transition: transform 0.3s ease;
                }
                .credit-score-absa-logo-img:hover {
                    transform: scale(1.05);
                }
                .credit-score-nav-links {
                    display: flex;
                    align-items: center;
                    gap: 25px;
                    flex-grow: 1;
                    justify-content: center;
                }
                .credit-score-nav-links a {
                    text-decoration: none;
                    color: #555;
                    font-size: 14px;
                    font-weight: 500;
                    padding: 5px 0;
                    transition: color 0.3s ease, border-bottom-color 0.3s ease, transform 0.2s ease;
                }
                .credit-score-nav-links a:hover, .credit-score-nav-links a.active {
                    color: #800020;
                    border-bottom: 2px solid #800020;
                    transform: translateY(-2px);
                }
                .credit-score-header-right {
                    display: flex;
                    align-items: center;
                    gap: 20px;
                }
                .credit-score-header-right .icon-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 5px;
                    display: flex;
                    align-items: center;
                    color: #555;
                    transition: color 0.3s ease, transform 0.2s ease;
                }
                .credit-score-header-right .icon-btn:hover {
                    color: #800020;
                    transform: scale(1.1);
                }
                .credit-score-user-info {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-size: 14px;
                    font-weight: bold;
                    color: #333;
                    transition: color 0.3s ease;
                }
                .credit-score-user-info:hover {
                    color: #800020;
                }
                .credit-score-user-info svg {
                    color: #800020;
                    transition: transform 0.3s ease;
                }
                .credit-score-user-info:hover svg {
                    transform: rotate(10deg);
                }
                .credit-score-main-content {
                    padding: 30px 40px;
                    flex-grow: 1;
                    animation: fadeIn 0.7s ease-out;
                    max-width: 1200px;
                    margin: 20px auto;
                    width: 100%;
                }
                .credit-score-breadcrumb {
                    display: flex;
                    align-items: center;
                    font-size: 0.9rem;
                    color: #777;
                    margin-bottom: 20px;
                    animation: fadeIn 0.5s ease-out;
                }
                .credit-score-breadcrumb a {
                    color: #555;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                .credit-score-breadcrumb a:hover {
                    color: #800020;
                }
                .credit-score-breadcrumb span {
                    color: #333;
                    font-weight: bold;
                }
                .credit-score-breadcrumb svg {
                    margin: 0 10px;
                    color: #777;
                }
                .credit-score-form-section {
                    background: #fff;
                    border-radius: 8px;
                    padding: 25px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    margin-bottom: 30px;
                    position: relative;
                    overflow: hidden;
                    animation: fadeIn 0.8s ease-out;
                }
                .credit-score-form-section .icon-background {
                    position: absolute;
                    top: 15px;
                    right: 15px;
                    color: rgba(128, 0, 32, 0.1);
                    pointer-events: none;
                    transform: rotate(-15deg);
                }
                .credit-score-form-section .icon-background svg {
                    width: 64px;
                    height: 64px;
                }
                .credit-score-form-section h2 {
                    font-size: 1.8rem;
                    font-weight: bold;
                    color: #333;
                    margin-bottom: 10px;
                }
                .credit-score-form-section p {
                    font-size: 1rem;
                    color: #777;
                    margin-bottom: 20px;
                }
                .credit-score-form-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 30px;
                    margin-bottom: 30px;
                }
                .credit-score-form-group {
                    animation: fadeIn 0.5s ease-out;
                }
                .credit-score-form-group label {
                    display: block;
                    font-size: 0.9rem;
                    font-weight: bold;
                    color: #555;
                    margin-bottom: 8px;
                    transition: color 0.3s ease;
                }
                .credit-score-form-group:hover label {
                    color: #800020;
                }
                .credit-score-form-group .read-only-input {
                    width: 100%;
                    padding: 12px;
                    border: 1px solid #e0e0e0;
                    border-radius: 5px;
                    font-size: 0.9rem;
                    color: #333;
                    background: #f9f9f9;
                    cursor: default;
                    box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);
                    transition: border-color 0.3s ease, box-shadow 0.3s ease;
                }
                .credit-score-form-group .read-only-input:focus {
                    outline: none;
                    border-color: #e0e0e0;
                    box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);
                }
                .credit-score-tabs {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 4px;
                    background: #f0f0f0;
                    border-radius: 8px;
                    margin-bottom: 25px;
                    position: sticky;
                    top: 60px;
                    z-index: 10;
                    box-shadow: 0 2px 6px rgba(0,0,0,0.05);
                    padding: 2px;
                }
                .credit-score-tab {
                    flex: 1;
                    padding: 12px 20px;
                    text-align: center;
                    background: #fff;
                    cursor: pointer;
                    border-radius: 6px;
                    transition: background 0.3s ease, color 0.3s ease, transform 0.2s ease, box-shadow 0.2s ease;
                }
                .credit-score-tab:hover {
                    background: #f9f9f9;
                    transform: translateY(-2px);
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }
                .credit-score-tab.active {
                    background: #800020;
                    color: #fff;
                    font-weight: 500;
                    transform: translateY(-2px);
                }
                .credit-score-tab-content {
                    display: none;
                    padding: 20px;
                    background: #fff;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    transition: opacity 0.3s ease;
                }
                .credit-score-tab-content.active {
                    display: block;
                    animation: fadeIn 0.5s ease-out;
                }
                .credit-score-card {
                    background: #fff;
                    border-radius: 8px;
                    padding: 20px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    margin-bottom: 20px;
                }
                .credit-score-card h3 {
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: #333;
                    margin-bottom: 10px;
                    text-align: center;
                }
                .credit-score-card p {
                    font-size: 0.9rem;
                    color: #777;
                    margin-bottom: 15px;
                    text-align: center;
                }
                .credit-score-slider-container {
                    margin-bottom: 20px;
                }
                .credit-score-slider {
                    width: 100%;
                    height: 6px;
                    background: linear-gradient(to right, #e0e0e0, #e0e0e0);
                    border-radius: 3px;
                    appearance: none;
                    outline: none;
                    cursor: pointer;
                }
                .credit-score-slider::-webkit-slider-runnable-track {
                    background: linear-gradient(to right, #800020 0%, #800020 var(--filled-width, 0%), #e8e8e8 var(--filled-width, 0%), #e8e8e8 100%);
                    border-radius: 3px;
                    height: 6px;
                }
                .credit-score-slider::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    width: 14px;
                    height: 14px;
                    background: #800020;
                    border: 2px solid #fff;
                    border-radius: 50%;
                    box-shadow: 0 0 6px rgba(0,0,0,0.2);
                    cursor: pointer;
                    transition: transform 0.2s ease;
                }
                .credit-score-slider::-webkit-slider-thumb:hover {
                    transform: scale(1.2);
                }
                .credit-score-slider::-moz-range-track {
                    background: linear-gradient(to right, #800020 0%, #800020 var(--filled-width, 0%), #e8e8e8 var(--filled-width, 0%), #e8e8e8 100%);
                    border-radius: 3px;
                    height: 6px;
                }
                .credit-score-slider::-moz-range-thumb {
                    width: 14px;
                    height: 14px;
                    background: #800020;
                    border: 2px solid #fff;
                    border-radius: 50%;
                    box-shadow: 0 0 6px rgba(0,0,0,0.2);
                    cursor: pointer;
                }
                .credit-score-slider-value {
                    display: flex;
                    justify-content: space-between;
                    font-size: 0.85rem;
                    color: #555;
                    margin-top: 6px;
                }
                .credit-score-select {
                    width: 100%;
                    padding: 12px;
                    border: 1px solid #e0e0e0;
                    border-radius: 5px;
                    font-size: 0.9rem;
                    color: #333;
                    background: #fff;
                    box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);
                    appearance: none;
                    cursor: pointer;
                    transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.2s ease;
                }
                .credit-score-select:hover {
                    border-color: #d0d0d0;
                    transform: translateY(-1px);
                }
                .credit-score-select:focus {
                    outline: none;
                    border-color: #800020;
                    box-shadow: 0 0 5px rgba(128, 0, 32, 0.3);
                }
                .credit-score-circular-bar {
                    position: relative;
                    width: 200px;
                    height: 200px;
                    margin: 0 auto;
                }
                .credit-score-circular-bar svg {
                    transform: rotate(-90deg);
                }
                .credit-score-circular-bar .background-circle {
                    fill: none;
                    stroke: #e0e0e0;
                    stroke-width: 15;
                }
                .credit-score-circular-bar .progress-circle {
                    fill: none;
                    stroke: ${getScoreColor(currentScore)};
                    stroke-width: 15;
                    stroke-linecap: round;
                    stroke-dasharray: 283;
                    stroke-dashoffset: ${283 - ((currentScore - 300) / (850 - 300) * 283)};
                    transition: stroke-dashoffset 0.5s ease-out;
                }
                .credit-score-circular-bar .center-text {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    font-size: 2rem;
                    font-weight: bold;
                    color: ${getScoreColor(currentScore)};
                }
                .simulation-circular-bar {
                    position: relative;
                    width: 200px;
                    height: 200px;
                    margin: 0 auto;
                }
                .simulation-circular-bar svg {
                    transform: rotate(-90deg);
                }
                .simulation-circular-bar .background-circle {
                    fill: none;
                    stroke: #e0e0e0;
                    stroke-width: 15;
                }
                .simulation-circular-bar .progress-circle {
                    fill: none;
                    stroke: ${getScoreColor(simulatedScore)};
                    stroke-width: 15;
                    stroke-linecap: round;
                    stroke-dasharray: 283;
                    stroke-dashoffset: ${283 - ((simulatedScore - 300) / (850 - 300) * 283)};
                    transition: stroke-dashoffset 0.5s ease-out;
                }
                .simulation-circular-bar .center-text {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    font-size: 2rem;
                    font-weight: bold;
                    color: ${getScoreColor(simulatedScore)};
                }
                .slider-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 25px;
                    margin-bottom: 30px;
                }
                @media (max-width: 1200px) {
                    .credit-score-header {
                        padding: 12px 20px;
                    }
                    .credit-score-nav-links {
                        gap: 15px;
                    }
                    .credit-score-main-content {
                        padding: 20px;
                    }
                    .credit-score-form-grid {
                        grid-template-columns: 1fr;
                    }
                    .slider-grid {
                        grid-template-columns: 1fr;
                    }
                }
                @media (max-width: 768px) {
                    .credit-score-header {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 12px 15px;
                    }
                    .credit-score-header-left, .credit-score-header-right {
                        width: 100%;
                        justify-content: space-between;
                        margin-bottom: 10px;
                    }
                    .credit-score-logo-tagline {
                        position: static;
                        text-align: left;
                        margin-right: 0;
                        margin-bottom: 10px;
                    }
                    .credit-score-absa-logo-img {
                        margin-left: 0;
                    }
                    .credit-score-nav-links {
                        display: none;
                    }
                    .credit-score-form-section {
                        padding: 20px;
                    }
                    .credit-score-tabs {
                        flex-direction: column;
                        top: 50px;
                    }
                    .credit-score-tab {
                        width: 100%;
                    }
                    .slider-grid {
                        grid-template-columns: 1fr;
                    }
                    .credit-score-circular-bar, .simulation-circular-bar {
                        width: 150px;
                        height: 150px;
                    }
                    .credit-score-circular-bar .center-text, .simulation-circular-bar .center-text {
                        font-size: 1.5rem;
                    Ascendant: 1;
                    }
                }
                table {
                    border: 1px solid #e0e0e0;
                    border-radius: 5px;
                    overflow: hidden;
                }
                th, td {
                    padding: 12px;
                    border-bottom: 1px solid #e0e0e0;
                }
                th {
                    background: #f0f0f0;
                    font-weight: bold;
                }
                tr:last-child td {
                    border-bottom: none;
                }
            `}</style>

            {/* Header */}
            <header className="credit-score-header">
                <div className="credit-score-header-left">
                    <div className="credit-score-logo-tagline">
                        <span>Your</span>
                        <span>Story</span>
                        <span>Matters</span>
                    </div>
                    <div className="credit-score-absa-logo-img"></div>
                </div>
                <nav className="credit-score-nav-links">
                    <a href="#" onClick={handleDashboardClick}>Dashboard</a>
                    <a href="#" onClick={handleApplicationsClick}>Applications</a>
                    <a href="#" onClick={handleDocumentsClick}>Documents</a>
                    <a href="#">Payments</a>
                    <a href="#">Resources</a>
                </nav>
                <div className="credit-score-header-right">
                    <button className="icon-btn">{BellIcon}</button>
                    <div className="credit-score-user-info">
                        {UserCircleIcon} Network Navigators
                    </div>
                    <button
                        className="md:hidden icon-btn"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>
                </div>
            </header>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="credit-score-mobile-menu md:hidden">
                    <ul>
                        <li><a href="#" onClick={handleDashboardClick}>Dashboard</a></li>
                        <li><a href="#" onClick={handleApplicationsClick}>Applications</a></li>
                        <li><a href="#" onClick={handleDocumentsClick} className="active">Documents</a></li>
                        <li><a href="#">Payments</a></li>
                        <li><a href="#">Resources</a></li>
                        <li className="user-info">
                            {UserCircleIcon} Network Navigators
                        </li>
                    </ul>
                </div>
            )}

            {/* Main Content */}
            <main className="credit-score-main-content">
                <div className="credit-score-breadcrumb">
                    <a href="#" onClick={handleDashboardClick}>Dashboard</a>
                    {ArrowRightIcon}
                    <span>Credit Score</span>
                </div>

                {/* Custom Tabs Implementation */}
                <div className="credit-score-tabs">
                    <div
                        className={`credit-score-tab ${activeTab === 'credit-score' ? 'active' : ''}`}
                        onClick={() => setActiveTab('credit-score')}
                    >
                        Credit Score
                    </div>
                    <div
                        className={`credit-score-tab ${activeTab === 'simulation' ? 'active' : ''}`}
                        onClick={() => setActiveTab('simulation')}
                    >
                        What-If Simulation
                    </div>
                    <div
                        className={`credit-score-tab ${activeTab === 'benchmarks' ? 'active' : ''}`}
                        onClick={() => setActiveTab('benchmarks')}
                    >
                        Benchmarks
                    </div>
                </div>

                {/* Tab Content */}
                <div className="credit-score-tab-content active" style={{ display: activeTab === 'credit-score' ? 'block' : 'none' }}>
                    {loading && <p>Loading credit score...</p>}
                    {error && <p className="text-red-500">{error}</p>}
                    {!loading && !error && (
                        <section className="credit-score-form-section">
                            <h2>AI-Powered SME Credit Score Assessment</h2>
                            <p>
                                This live demonstration displays a dynamically updated credit score calculated by our advanced AI model,
                                based on a sample of South African SME data from our dataset.
                            </p>
                            <div className="credit-score-form-grid">
                                <div className="credit-score-form-group">
                                    <label>Annual Business Revenue (ZAR)</label>
                                    <input
                                        type="text"
                                        name="annualRevenue"
                                        value={formData.annualRevenue}
                                        readOnly
                                        className="read-only-input"
                                    />
                                </div>
                                <div className="credit-score-form-group">
                                    <label>Time in Business (Years)</label>
                                    <input
                                        type="text"
                                        name="timeInBusiness"
                                        value={formData.timeInBusiness}
                                        readOnly
                                        className="read-only-input"
                                    />
                                </div>
                                <div className="credit-score-form-group">
                                    <label>Previous Loan Repayment History</label>
                                    <input
                                        type="text"
                                        name="loanHistory"
                                        value={formData.loanHistory}
                                        readOnly
                                        className="read-only-input"
                                    />
                                </div>
                                <div className="credit-score-form-group">
                                    <label>Industry</label>
                                    <input
                                        type="text"
                                        name="industry"
                                        value={formData.industry}
                                        readOnly
                                        className="read-only-input"
                                    />
                                </div>
                                <div className="credit-score-form-group">
                                    <label>Total Existing Business Debt (ZAR)</label>
                                    <input
                                        type="text"
                                        name="existingDebt"
                                        value={formData.existingDebt}
                                        readOnly
                                        className="read-only-input"
                                    />
                                </div>
                                <div className="credit-score-form-group">
                                    <label>Credit Utilization Ratio (%)</label>
                                    <input
                                        type="text"
                                        name="creditUtilization"
                                        value={formData.creditUtilization}
                                        readOnly
                                        className="read-only-input"
                                    />
                                </div>
                            </div>
                            <div className="text-center text-gray-500 text-sm italic">
                                The fields above represent typical data points analyzed by our model for SME credit assessment.
                            </div>
                            <div className="icon-background">{LineChartIcon}</div>
                        </section>
                    )}

                    {!loading && !error && (
                        <div className="credit-score-card">
                            <h3>Current Credit Score</h3>
                            <p>Your current SME credit score</p>
                            <div className="credit-score-circular-bar">
                                <svg width="200" height="200">
                                    <defs>
                                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" style={{ stopColor: getScoreColor(currentScore), stopOpacity: 1 }} />
                                            <stop offset="100%" style={{ stopColor: getScoreColor(currentScore), stopOpacity: 0.2 }} />
                                        </linearGradient>
                                    </defs>
                                    <circle
                                        className="background-circle"
                                        cx="100"
                                        cy="100"
                                        r="90"
                                    />
                                    <circle
                                        className="progress-circle"
                                        cx="100"
                                        cy="100"
                                        r="90"
                                        style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
                                    />
                                </svg>
                                <div className="center-text">{Math.round(currentScore).toString().replace(/,/g, '')}</div>
                            </div>
                            <p className="text-center text-lg font-semibold" style={{ color: getScoreColor(currentScore) }}>
                                {getScoreFeedback(currentScore)}
                            </p>
                        </div>
                    )}
                </div>

                <div className="credit-score-tab-content" style={{ display: activeTab === 'simulation' ? 'block' : 'none' }}>
                    <div className="credit-score-card">
                        <h3>What-If Simulation</h3>
                        <p>Test how different factors might affect your credit score</p>
                        <div className="slider-grid">
                            <div className="credit-score-slider-container" style={{"--filled-width": `${(simulationInput.paymentHistory / 100) * 100}%`}}>
                                <label className="text-sm font-medium">Payment History (%)</label>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    step="5"
                                    value={simulationInput.paymentHistory}
                                    onChange={(e) => setSimulationInput(prev => ({ ...prev, paymentHistory: parseInt(e.target.value) }))}
                                    className="credit-score-slider"
                                />
                                <div className="credit-score-slider-value">
                                    <span>0%</span>
                                    <span>{simulationInput.paymentHistory}%</span>
                                    <span>100%</span>
                                </div>
                            </div>
                            <div className="credit-score-slider-container" style={{"--filled-width": `${(simulationInput.creditUtilization / 100) * 100}%`}}>
                                <label className="text-sm font-medium">Credit Utilization (%)</label>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    step="5"
                                    value={simulationInput.creditUtilization}
                                    onChange={(e) => setSimulationInput(prev => ({ ...prev, creditUtilization: parseInt(e.target.value) }))}
                                    className="credit-score-slider"
                                />
                                <div className="credit-score-slider-value">
                                    <span>0%</span>
                                    <span>{simulationInput.creditUtilization}%</span>
                                    <span>100%</span>
                                </div>
                            </div>
                            <div className="credit-score-slider-container" style={{"--filled-width": `${(simulationInput.businessAge / 20) * 100}%`}}>
                                <label className="text-sm font-medium">Business Age (Years)</label>
                                <input
                                    type="range"
                                    min="0"
                                    max="20"
                                    step="1"
                                    value={simulationInput.businessAge}
                                    onChange={(e) => setSimulationInput(prev => ({ ...prev, businessAge: parseInt(e.target.value) }))}
                                    className="credit-score-slider"
                                />
                                <div className="credit-score-slider-value">
                                    <span>0</span>
                                    <span>{simulationInput.businessAge}</span>
                                    <span>20</span>
                                </div>
                            </div>
                            <div className="credit-score-slider-container" style={{"--filled-width": `${(simulationInput.cashFlowStability / 100) * 100}%`}}>
                                <label className="text-sm font-medium">Cash Flow Stability (%)</label>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    step="5"
                                    value={simulationInput.cashFlowStability}
                                    onChange={(e) => setSimulationInput(prev => ({ ...prev, cashFlowStability: parseInt(e.target.value) }))}
                                    className="credit-score-slider"
                                />
                                <div className="credit-score-slider-value">
                                    <span>0%</span>
                                    <span>{simulationInput.cashFlowStability}%</span>
                                    <span>100%</span>
                                </div>
                            </div>
                            <div className="credit-score-slider-container" style={{"--filled-width": `${(simulationInput.industryRiskManagement / 100) * 100}%`}}>
                                <label className="text-sm font-medium">Industry Risk Management (%)</label>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    step="5"
                                    value={simulationInput.industryRiskManagement}
                                    onChange={(e) => setSimulationInput(prev => ({ ...prev, industryRiskManagement: parseInt(e.target.value) }))}
                                    className="credit-score-slider"
                                />
                                <div className="credit-score-slider-value">
                                    <span>0%</span>
                                    <span>{simulationInput.industryRiskManagement}%</span>
                                    <span>100%</span>
                                </div>
                            </div>
                            <div className="credit-score-slider-container" style={{"--filled-width": `${(simulationInput.existingDebt / 30000000) * 100}%`}}>
                                <label className="text-sm font-medium">Total Existing Debt (ZAR)</label>
                                <input
                                    type="range"
                                    min="0"
                                    max="30000000"
                                    step="100000"
                                    value={simulationInput.existingDebt}
                                    onChange={(e) => setSimulationInput(prev => ({ ...prev, existingDebt: parseFloat(e.target.value) }))}
                                    className="credit-score-slider"
                                />
                                <div className="credit-score-slider-value">
                                    <span>0</span>
                                    <span>{simulationInput.existingDebt.toLocaleString()}</span>
                                    <span>30M</span>
                                </div>
                            </div>
                            <div className="credit-score-slider-container">
                                <label className="text-sm font-medium">Loan Repayment History</label>
                                <select
                                    value={simulationInput.loanHistory}
                                    onChange={(e) => setSimulationInput(prev => ({ ...prev, loanHistory: e.target.value }))}
                                    className="credit-score-select"
                                >
                                    <option value="Poor">Poor</option>
                                    <option value="Fair">Fair</option>
                                    <option value="Good">Good</option>
                                </select>
                            </div>
                            <div className="credit-score-slider-container" style={{"--filled-width": `${(simulationInput.annualRevenue / 30000000) * 100}%`}}>
                                <label className="text-sm font-medium">Annual Revenue (ZAR)</label>
                                <input
                                    type="range"
                                    min="0"
                                    max="30000000"
                                    step="500000"
                                    value={simulationInput.annualRevenue}
                                    onChange={(e) => setSimulationInput(prev => ({ ...prev, annualRevenue: parseFloat(e.target.value) }))}
                                    className="credit-score-slider"
                                />
                                <div className="credit-score-slider-value">
                                    <span>0</span>
                                    <span>{simulationInput.annualRevenue.toLocaleString()}</span>
                                    <span>30M</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 text-center">
                            <div className="simulation-circular-bar">
                                <svg width="200" height="200">
                                    <defs>
                                        <linearGradient id="simulation-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" style={{ stopColor: getScoreColor(simulatedScore), stopOpacity: 1 }} />
                                            <stop offset="100%" style={{ stopColor: getScoreColor(simulatedScore), stopOpacity: 0.2 }} />
                                        </linearGradient>
                                    </defs>
                                    <circle
                                        className="background-circle"
                                        cx="100"
                                        cy="100"
                                        r="90"
                                    />
                                    <circle
                                        className="progress-circle"
                                        cx="100"
                                        cy="100"
                                        r="90"
                                        style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
                                    />
                                </svg>
                                <div className="center-text">{Math.round(simulatedScore).toString().replace(/,/g, '')}</div>
                            </div>
                            <p className="text-center text-lg font-semibold" style={{ color: getScoreColor(simulatedScore) }}>
                                {getScoreFeedback(simulatedScore)}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="credit-score-tab-content" style={{ display: activeTab === 'benchmarks' ? 'block' : 'none' }}>
                    {loading ? <p>Loading benchmarks...</p> : error ? <p className="text-red-500">{error}</p> : (
                        <div className="credit-score-card">
                            <h3>Industry Benchmarking</h3>
                            <p>Compare your performance against industry averages and excellence standards based on model data</p>
                            <div className="h-96 mb-6">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={metricsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="metric" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="your" fill="#3B82F6" name="Your Score" />
                                        <Bar dataKey="industry" fill="#9CA3AF" name="Industry Average" />
                                        <Bar dataKey="excellent" fill="#10B981" name="Excellence Standard" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                            <div style={{ height: '400px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={metricsData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="metric" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="your" fill="#3B82F6" name="Your Score" />
                                    <Bar dataKey="industry" fill="#9CA3AF" name="Industry Average" />
                                    <Bar dataKey="excellent" fill="#10B981" name="Excellence Standard" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold text-gray-800 mt-4">Performance Summary</h4>
                                <p className="text-gray-700 mb-4">
                                    You have {strengths.length} strengths and {improvements.length} areas for improvement compared to the industry average.
                                </p>
                                <h4 className="text-lg font-semibold text-gray-800 mt-4">Strengths</h4>
                                <ul className="mb-4">
                                    {strengths.map(m => (
                                        <li key={m.metric} className="text-green-600 mb-2">
                                            {getComparisonText(m.metric, m.your, m.industry, lowerIsBetter.includes(m.metric))}
                                        </li>
                                    ))}
                                </ul>
                                <h4 className="text-lg font-semibold text-gray-800 mt-4">Areas for Improvement</h4>
                                <ul>
                                    {improvements.map(m => (
                                        <li key={m.metric} className="text-orange-600 mb-2">
                                            {getComparisonText(m.metric, m.your, m.industry, lowerIsBetter.includes(m.metric))} 
                                            Aim for {lowerIsBetter.includes(m.metric) ? 'lower' : 'higher'} values to reach excellence ({m.excellent}%).
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default CreditScorePage;