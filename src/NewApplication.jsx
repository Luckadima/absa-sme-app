import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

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

export default function NewApplication() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        fundingAmount: '',
        fundingBridging: '',
        fundingAssets: '',
        fundingWorkingCapital: '',
        repaymentPeriod: '',
        contributionAmount: '',
        contributionDuration: '',
        contributionSource: '',
        items: [{ item: '', cost: '', supplier: '', availability: '' }],
        ownFunds: '',
        contributionFrom: '',
        businessDescription: '',
        contractingRegistered: '',
        pastContracts: '',
        privateContracts: '',
        contractTypes: { construction: false, maintenance: false, services: false, supply: false, other: '' },
        onTimeCompletion: '',
        nonPerformance: '',
        subContracting: '',
        subContractTypes: { construction: false, maintenance: false, services: false, supply: false, other: '' },
        subContactPerson: '',
        subContactDetails: '',
        subOnTime: '',
        otherIncome: '',
        otherIncomeValue: '',
        busyWithContracts: '',
        contractDetails: [{ authority: '', income: '', totalValue: '', startDate: '', endDate: '', amountDue: '' }],
        financeName: '',
        financeContractNumber: '',
        financePhone: '',
        financePosition: '',
        financeDateApproved: '',
        financeStartDate: '',
        financeTerm: '',
        financeDescription: '',
        prevWork: '',
        capacityChange: '',
        pricingTender: '',
        costOfCapital: '',
        termsStartDate: '',
        termsPaymentPeriods: '',
        termsRetention: '',
        termsQualityControl: '',
        termsPreconditions: '',
        termsContractAvailable: '',
        termsPaymentRequest: '',
        termsWorkCertified: '',
        termsPaymentFrequency: '',
        termsPenaltyClauses: '',
        termsGuarantees: '',
        termsPerformanceApplied: '',
        termsPerformanceDetails: '',
        termsClaim: '',
    });
    const [errors, setErrors] = useState({});

    const totalSteps = 5;
    const stepTitles = ["Funding Requirements", "Contracting History", "Contracting Finance", "Finance & Banking", "Terms & Conditions"];

    const handleBackToHome = () => navigate('/dashboard');
    const handleCancel = () => navigate('/dashboard');
    const handlePrevious = () => currentStep > 1 && setCurrentStep(currentStep - 1);

    const handleNext = () => {
        if (validateStep(currentStep)) {
            if (currentStep < totalSteps) {
                setCurrentStep(currentStep + 1);
            } else {
                alert(`Application submitted! Reference: ABS${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
            }
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
            contractTypes: name.startsWith('contractTypes') ? { ...prev.contractTypes, [name.split('.')[1]]: checked } : prev.contractTypes,
            subContractTypes: name.startsWith('subContractTypes') ? { ...prev.subContractTypes, [name.split('.')[1]]: checked } : prev.subContractTypes,
        }));
    };

    const handleArrayInputChange = (e, index, field) => {
        const newItems = [...formData.items];
        newItems[index][field] = e.target.value;
        setFormData(prev => ({ ...prev, items: newItems }));
    };

    const handleContractDetailsChange = (e, index, field) => {
        const newDetails = [...formData.contractDetails];
        newDetails[index][field] = e.target.value;
        setFormData(prev => ({ ...prev, contractDetails: newDetails }));
    };

    const validateStep = (step) => {
        const requiredFields = {
            1: ['fundingAmount', 'repaymentPeriod', 'items'],
            2: ['contractingRegistered', 'pastContracts', 'privateContracts', 'contractTypes', 'onTimeCompletion', 'subContracting', 'subContractTypes', 'subOnTime'],
            3: ['financeName', 'financeContractNumber', 'financePhone', 'financeDateApproved', 'financeStartDate', 'financeTerm', 'financeDescription', 'prevWork'],
            4: ['otherIncome', 'busyWithContracts'],
            5: ['termsStartDate', 'termsPaymentPeriods', 'termsRetention', 'termsQualityControl', 'termsContractAvailable'],
        }[step] || [];

        const newErrors = {};
        requiredFields.forEach(field => {
            if (!formData[field] && field !== 'items' && field !== 'contractTypes' && field !== 'subContractTypes' && field !== 'contractDetails') {
                newErrors[field] = 'This field is required.';
            } else if (field === 'items' && formData.items.some(item => !item.item || !item.cost || !item.supplier)) {
                newErrors.items = 'All items must have a name, cost, and supplier.';
            } else if (field === 'contractTypes' && !Object.values(formData.contractTypes).some(v => v)) {
                newErrors.contractTypes = 'At least one contract type is required.';
            } else if (field === 'subContractTypes' && formData.subContracting === 'yes' && !Object.values(formData.subContractTypes).some(v => v)) {
                newErrors.subContractTypes = 'At least one subcontract type is required.';
            } else if (field === 'contractDetails' && formData.busyWithContracts === 'yes' && formData.contractDetails.length === 0) {
                newErrors.contractDetails = 'Contract details are required.';
            }
        });

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="required">Amount of Funding Required (R)</label>
                            <input type="number" name="fundingAmount" value={formData.fundingAmount} onChange={handleInputChange} min="0" />
                            {errors.fundingAmount && <span className="error-message">{errors.fundingAmount}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">Repayment Period (Months)</label>
                            <input type="number" name="repaymentPeriod" value={formData.repaymentPeriod} onChange={handleInputChange} min="1" />
                            {errors.repaymentPeriod && <span className="error-message">{errors.repaymentPeriod}</span>}
                        </div>
                        <div className="form-group">
                            <label>Bridging Finance (R)</label>
                            <input type="number" name="fundingBridging" value={formData.fundingBridging} onChange={handleInputChange} min="0" />
                        </div>
                        <div className="form-group">
                            <label>Acquisition of Business Assets (R)</label>
                            <input type="number" name="fundingAssets" value={formData.fundingAssets} onChange={handleInputChange} min="0" />
                        </div>
                        <div className="form-group">
                            <label>Working Capital (R)</label>
                            <input type="number" name="fundingWorkingCapital" value={formData.fundingWorkingCapital} onChange={handleInputChange} min="0" />
                        </div>
                        <div className="form-group">
                            <label>Own Contribution Amount (R)</label>
                            <input type="number" name="contributionAmount" value={formData.contributionAmount} onChange={handleInputChange} min="0" />
                        </div>
                        <div className="form-group">
                            <label>Duration of Contribution (Months)</label>
                            <input type="number" name="contributionDuration" value={formData.contributionDuration} onChange={handleInputChange} min="0" />
                        </div>
                        <div className="form-group">
                            <label>Contribution Source</label>
                            <select name="contributionSource" value={formData.contributionSource} onChange={handleInputChange}>
                                <option value="">Select</option>
                                <option value="profit">Profit from previous contracts</option>
                                <option value="borrowed">Borrowed from elsewhere</option>
                                <option value="savings">Personal savings</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label className="required">Detailed Utilisation of Funds</label>
                            {formData.items.map((item, index) => (
                                <div key={index} style={{ display: 'flex', gap: '20px', marginBottom: '10px' }}>
                                    <input type="text" placeholder="Item" value={item.item} onChange={(e) => handleArrayInputChange(e, index, 'item')} />
                                    <input type="number" placeholder="Cost (R)" value={item.cost} onChange={(e) => handleArrayInputChange(e, index, 'cost')} min="0" />
                                    <input type="text" placeholder="Supplier(s)" value={item.supplier} onChange={(e) => handleArrayInputChange(e, index, 'supplier')} />
                                    <select value={item.availability} onChange={(e) => handleArrayInputChange(e, index, 'availability')}>
                                        <option value="">Select</option>
                                        <option value="good">Good</option>
                                        <option value="poor">Poor</option>
                                        <option value="not_sure">Not sure</option>
                                    </select>
                                </div>
                            ))}
                            {errors.items && <span className="error-message">{errors.items}</span>}
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label>Business Description</label>
                            <textarea name="businessDescription" value={formData.businessDescription} onChange={handleInputChange} />
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="required">Are you registered with the relevant contracting bodies?</label>
                            <div className="radio-group">
                                <label className="radio-item">
                                    <input type="radio" name="contractingRegistered" value="yes" checked={formData.contractingRegistered === 'yes'} onChange={handleInputChange} />
                                    Yes
                                </label>
                                <label className="radio-item">
                                    <input type="radio" name="contractingRegistered" value="no" checked={formData.contractingRegistered === 'no'} onChange={handleInputChange} />
                                    No
                                </label>
                            </div>
                            {errors.contractingRegistered && <span className="error-message">{errors.contractingRegistered}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">How many government contracts have you completed in the past 2 years?</label>
                            <input type="number" name="pastContracts" value={formData.pastContracts} onChange={handleInputChange} min="0" />
                            {errors.pastContracts && <span className="error-message">{errors.pastContracts}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">How many private sector contracts have you completed in the last 2 years?</label>
                            <input type="number" name="privateContracts" value={formData.privateContracts} onChange={handleInputChange} min="0" />
                            {errors.privateContracts && <span className="error-message">{errors.privateContracts}</span>}
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label className="required">What type of contracts were these?</label>
                            <div className="checkbox-group">
                                <label className="checkbox-item">
                                    <input type="checkbox" name="contractTypes.construction" checked={formData.contractTypes.construction} onChange={handleInputChange} />
                                    Construction
                                </label>
                                <label className="checkbox-item">
                                    <input type="checkbox" name="contractTypes.maintenance" checked={formData.contractTypes.maintenance} onChange={handleInputChange} />
                                    Maintenance and repairs
                                </label>
                                <label className="checkbox-item">
                                    <input type="checkbox" name="contractTypes.services" checked={formData.contractTypes.services} onChange={handleInputChange} />
                                    Services
                                </label>
                                <label className="checkbox-item">
                                    <input type="checkbox" name="contractTypes.supply" checked={formData.contractTypes.supply} onChange={handleInputChange} />
                                    Supply of goods
                                </label>
                                <label className="checkbox-item">
                                    <input type="checkbox" name="contractTypes.other" checked={formData.contractTypes.other} onChange={handleInputChange} />
                                    Other
                                    <input type="text" name="contractTypes.other" value={formData.contractTypes.other} onChange={handleInputChange} style={{ marginLeft: '10px' }} />
                                </label>
                            </div>
                            {errors.contractTypes && <span className="error-message">{errors.contractTypes}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">Were they completed on time?</label>
                            <div className="radio-group">
                                <label className="radio-item">
                                    <input type="radio" name="onTimeCompletion" value="yes" checked={formData.onTimeCompletion === 'yes'} onChange={handleInputChange} />
                                    Yes
                                </label>
                                <label className="radio-item">
                                    <input type="radio" name="onTimeCompletion" value="no" checked={formData.onTimeCompletion === 'no'} onChange={handleInputChange} />
                                    No
                                </label>
                            </div>
                            {errors.onTimeCompletion && <span className="error-message">{errors.onTimeCompletion}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">Have you ever lost retention fees because of non-performance?</label>
                            <div className="radio-group">
                                <label className="radio-item">
                                    <input type="radio" name="nonPerformance" value="yes" checked={formData.nonPerformance === 'yes'} onChange={handleInputChange} />
                                    Yes
                                </label>
                                <label className="radio-item">
                                    <input type="radio" name="nonPerformance" value="no" checked={formData.nonPerformance === 'no'} onChange={handleInputChange} />
                                    No
                                </label>
                            </div>
                            {errors.nonPerformance && <span className="error-message">{errors.nonPerformance}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">How many subcontracting jobs have you done in the past 2 years?</label>
                            <input type="number" name="subContracting" value={formData.subContracting} onChange={handleInputChange} min="0" />
                            {errors.subContracting && <span className="error-message">{errors.subContracting}</span>}
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label className="required">What type of subcontracts were these?</label>
                            <div className="checkbox-group">
                                <label className="checkbox-item">
                                    <input type="checkbox" name="subContractTypes.construction" checked={formData.subContractTypes.construction} onChange={handleInputChange} />
                                    Construction
                                </label>
                                <label className="checkbox-item">
                                    <input type="checkbox" name="subContractTypes.maintenance" checked={formData.subContractTypes.maintenance} onChange={handleInputChange} />
                                    Maintenance and repairs
                                </label>
                                <label className="checkbox-item">
                                    <input type="checkbox" name="subContractTypes.services" checked={formData.subContractTypes.services} onChange={handleInputChange} />
                                    Services
                                </label>
                                <label className="checkbox-item">
                                    <input type="checkbox" name="subContractTypes.supply" checked={formData.subContractTypes.supply} onChange={handleInputChange} />
                                    Supply of goods
                                </label>
                                <label className="checkbox-item">
                                    <input type="checkbox" name="subContractTypes.other" checked={formData.subContractTypes.other} onChange={handleInputChange} />
                                    Other
                                    <input type="text" name="subContractTypes.other" value={formData.subContractTypes.other} onChange={handleInputChange} style={{ marginLeft: '10px' }} />
                                </label>
                            </div>
                            {errors.subContractTypes && <span className="error-message">{errors.subContractTypes}</span>}
                        </div>
                        <div className="form-group">
                            <label>Who did you sub-contract for?</label>
                            <input type="text" name="subContactPerson" value={formData.subContactPerson} onChange={handleInputChange} />
                        </div>
                        <div className="form-group">
                            <label>Contact Details</label>
                            <input type="text" name="subContactDetails" value={formData.subContactDetails} onChange={handleInputChange} />
                        </div>
                        <div className="form-group">
                            <label>Were they completed on time?</label>
                            <div className="radio-group">
                                <label className="radio-item">
                                    <input type="radio" name="subOnTime" value="yes" checked={formData.subOnTime === 'yes'} onChange={handleInputChange} />
                                    Yes
                                </label>
                                <label className="radio-item">
                                    <input type="radio" name="subOnTime" value="no" checked={formData.subOnTime === 'no'} onChange={handleInputChange} />
                                    No
                                </label>
                            </div>
                            {errors.subOnTime && <span className="error-message">{errors.subOnTime}</span>}
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="required">Name of Contracting Authority</label>
                            <input type="text" name="financeName" value={formData.financeName} onChange={handleInputChange} />
                            {errors.financeName && <span className="error-message">{errors.financeName}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">Contract Number</label>
                            <input type="text" name="financeContractNumber" value={formData.financeContractNumber} onChange={handleInputChange} />
                            {errors.financeContractNumber && <span className="error-message">{errors.financeContractNumber}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">Telephone (Telkom)</label>
                            <input type="tel" name="financePhone" value={formData.financePhone} onChange={handleInputChange} />
                            {errors.financePhone && <span className="error-message">{errors.financePhone}</span>}
                        </div>
                        <div className="form-group">
                            <label>Cell Position</label>
                            <input type="text" name="financePosition" value={formData.financePosition} onChange={handleInputChange} />
                        </div>
                        <div className="form-group">
                            <label className="required">Date Contract Approved</label>
                            <input type="date" name="financeDateApproved" value={formData.financeDateApproved} onChange={handleInputChange} max="2025-07-28" />
                            {errors.financeDateApproved && <span className="error-message">{errors.financeDateApproved}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">Starting Date of Contract</label>
                            <input type="date" name="financeStartDate" value={formData.financeStartDate} onChange={handleInputChange} max="2025-07-28" />
                            {errors.financeStartDate && <span className="error-message">{errors.financeStartDate}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">Term of Contract (Months)</label>
                            <input type="number" name="financeTerm" value={formData.financeTerm} onChange={handleInputChange} min="1" />
                            {errors.financeTerm && <span className="error-message">{errors.financeTerm}</span>}
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label className="required">Brief Description of Contract and Work to be Done</label>
                            <textarea name="financeDescription" value={formData.financeDescription} onChange={handleInputChange} />
                            {errors.financeDescription && <span className="error-message">{errors.financeDescription}</span>}
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label className="required">Has your business done this kind of work before?</label>
                            <div className="radio-group">
                                <label className="radio-item">
                                    <input type="radio" name="prevWork" value="yes" checked={formData.prevWork === 'yes'} onChange={handleInputChange} />
                                    Yes
                                </label>
                                <label className="radio-item">
                                    <input type="radio" name="prevWork" value="no" checked={formData.prevWork === 'no'} onChange={handleInputChange} />
                                    No
                                </label>
                            </div>
                            {errors.prevWork && <span className="error-message">{errors.prevWork}</span>}
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label>If "Yes" to (1) or (2), please explain how you plan to cope with the changes in the capacity of your business.</label>
                            <textarea name="capacityChange" value={formData.capacityChange} onChange={handleInputChange} />
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="required">Have you had any other sources of income coming into your business over the past 12 (twelve) months besides these contracts/subcontracts?</label>
                            <div className="radio-group">
                                <label className="radio-item">
                                    <input type="radio" name="otherIncome" value="yes" checked={formData.otherIncome === 'yes'} onChange={handleInputChange} />
                                    Yes
                                </label>
                                <label className="radio-item">
                                    <input type="radio" name="otherIncome" value="no" checked={formData.otherIncome === 'no'} onChange={handleInputChange} />
                                    No
                                </label>
                            </div>
                            {errors.otherIncome && <span className="error-message">{errors.otherIncome}</span>}
                        </div>
                        {formData.otherIncome === 'yes' && (
                            <div className="form-group">
                                <label>If "Yes", what was the value of the work done? (R)</label>
                                <input type="number" name="otherIncomeValue" value={formData.otherIncomeValue} onChange={handleInputChange} min="0" />
                            </div>
                        )}
                        <div className="form-group">
                            <label className="required">Are you busy with any other contracts at the moment?</label>
                            <div className="radio-group">
                                <label className="radio-item">
                                    <input type="radio" name="busyWithContracts" value="yes" checked={formData.busyWithContracts === 'yes'} onChange={handleInputChange} />
                                    Yes
                                </label>
                                <label className="radio-item">
                                    <input type="radio" name="busyWithContracts" value="no" checked={formData.busyWithContracts === 'no'} onChange={handleInputChange} />
                                    No
                                </label>
                            </div>
                            {errors.busyWithContracts && <span className="error-message">{errors.busyWithContracts}</span>}
                        </div>
                        {formData.busyWithContracts === 'yes' && (
                            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                <label>Contract Details</label>
                                {formData.contractDetails.map((detail, index) => (
                                    <div key={index} style={{ display: 'flex', gap: '20px', marginBottom: '10px' }}>
                                        <input type="text" placeholder="Authority" value={detail.authority} onChange={(e) => handleContractDetailsChange(e, index, 'authority')} />
                                        <input type="number" placeholder="Monthly Income (R)" value={detail.income} onChange={(e) => handleContractDetailsChange(e, index, 'income')} min="0" />
                                        <input type="number" placeholder="Total Value (R)" value={detail.totalValue} onChange={(e) => handleContractDetailsChange(e, index, 'totalValue')} min="0" />
                                        <input type="date" placeholder="Start Date" value={detail.startDate} onChange={(e) => handleContractDetailsChange(e, index, 'startDate')} max="2025-07-28" />
                                        <input type="date" placeholder="End Date" value={detail.endDate} onChange={(e) => handleContractDetailsChange(e, index, 'endDate')} max="2025-07-28" />
                                        <input type="number" placeholder="Amount Due (R)" value={detail.amountDue} onChange={(e) => handleContractDetailsChange(e, index, 'amountDue')} min="0" />
                                    </div>
                                ))}
                                {errors.contractDetails && <span className="error-message">{errors.contractDetails}</span>}
                            </div>
                        )}
                    </div>
                );
            case 5:
                return (
                    <div className="form-grid">
                        <div className="form-group">
                            <label className="required">Starting Date</label>
                            <input type="date" name="termsStartDate" value={formData.termsStartDate} onChange={handleInputChange} max="2025-07-28" />
                            {errors.termsStartDate && <span className="error-message">{errors.termsStartDate}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">Payment Periods</label>
                            <input type="text" name="termsPaymentPeriods" value={formData.termsPaymentPeriods} onChange={handleInputChange} />
                            {errors.termsPaymentPeriods && <span className="error-message">{errors.termsPaymentPeriods}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">Retention Guarantee (R)</label>
                            <input type="number" name="termsRetention" value={formData.termsRetention} onChange={handleInputChange} min="0" />
                            {errors.termsRetention && <span className="error-message">{errors.termsRetention}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">Quality Control Process</label>
                            <input type="text" name="termsQualityControl" value={formData.termsQualityControl} onChange={handleInputChange} />
                            {errors.termsQualityControl && <span className="error-message">{errors.termsQualityControl}</span>}
                        </div>
                        <div className="form-group">
                            <label className="required">Is the contract available?</label>
                            <div className="radio-group">
                                <label className="radio-item">
                                    <input type="radio" name="termsContractAvailable" value="yes" checked={formData.termsContractAvailable === 'yes'} onChange={handleInputChange} />
                                    Yes
                                </label>
                                <label className="radio-item">
                                    <input type="radio" name="termsContractAvailable" value="no" checked={formData.termsContractAvailable === 'no'} onChange={handleInputChange} />
                                    No
                                </label>
                            </div>
                            {errors.termsContractAvailable && <span className="error-message">{errors.termsContractAvailable}</span>}
                        </div>
                        <div className="form-group">
                            <label>What procedure(s) must you follow to request payment for work done?</label>
                            <textarea name="termsPaymentRequest" value={formData.termsPaymentRequest} onChange={handleInputChange} />
                        </div>
                        <div className="form-group">
                            <label>Will work be certified and by whom?</label>
                            <input type="text" name="termsWorkCertified" value={formData.termsWorkCertified} onChange={handleInputChange} />
                        </div>
                        <div className="form-group">
                            <label>How often can you request payments?</label>
                            <input type="text" name="termsPaymentFrequency" value={formData.termsPaymentFrequency} onChange={handleInputChange} />
                        </div>
                        <div className="form-group">
                            <label>Are there any penalty clauses for late delivery?</label>
                            <div className="radio-group">
                                <label className="radio-item">
                                    <input type="radio" name="termsPenaltyClauses" value="yes" checked={formData.termsPenaltyClauses === 'yes'} onChange={handleInputChange} />
                                    Yes
                                </label>
                                <label className="radio-item">
                                    <input type="radio" name="termsPenaltyClauses" value="no" checked={formData.termsPenaltyClauses === 'no'} onChange={handleInputChange} />
                                    No
                                </label>
                            </div>
                        </div>
                        <div className="form-group">
                            <label>What guarantees are required?</label>
                            <input type="text" name="termsGuarantees" value={formData.termsGuarantees} onChange={handleInputChange} />
                        </div>
                        <div className="form-group">
                            <label>Have you applied for performance guarantees before?</label>
                            <div className="radio-group">
                                <label className="radio-item">
                                    <input type="radio" name="termsPerformanceApplied" value="yes" checked={formData.termsPerformanceApplied === 'yes'} onChange={handleInputChange} />
                                    Yes
                                </label>
                                <label className="radio-item">
                                    <input type="radio" name="termsPerformanceApplied" value="no" checked={formData.termsPerformanceApplied === 'no'} onChange={handleInputChange} />
                                    No
                                </label>
                            </div>
                        </div>
                        <div className="form-group">
                            <label>If "Yes", who supplied these and how much were they for?</label>
                            <input type="text" name="termsPerformanceDetails" value={formData.termsPerformanceDetails} onChange={handleInputChange} />
                        </div>
                        <div className="form-group">
                            <label>Have you had a claim under a performance guarantee?</label>
                            <div className="radio-group">
                                <label className="radio-item">
                                    <input type="radio" name="termsClaim" value="yes" checked={formData.termsClaim === 'yes'} onChange={handleInputChange} />
                                    Yes
                                </label>
                                <label className="radio-item">
                                    <input type="radio" name="termsClaim" value="no" checked={formData.termsClaim === 'no'} onChange={handleInputChange} />
                                    No
                                </label>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="application-page-container">
            <style>{`
                .application-page-container {
                    font-family: 'Arial', 'Helvetica Neue', Helvetica, sans-serif;
                    background-color: #f2f2f2;
                    color: #333;
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                }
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
                    margin-right: 10px;
                }
                .app-absa-logo {
                    height: 35px;
                    width: 80px;
                    background-image: url('/absa-logo.jpeg');
                    background-size: contain;
                    background-repeat: no-repeat;
                    background-position: center;
                    margin-left: -27px;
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
                    color: #800020;
                    border-bottom: 2px solid #800020;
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
                    color: #800020;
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
                .progress-steps {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    background-color: #fff;
                    padding: 20px 40px;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                    margin-bottom: 30px;
                    flex-wrap: wrap;
                }
                .step-item {
                    display: flex;
                    align-items: center;
                    flex-direction: column;
                    text-align: center;
                    position: relative;
                    flex: 1;
                    min-width: 120px;
                }
                .step-item:not(:last-child)::after {
                    content: '';
                    position: absolute;
                    top: 18px;
                    left: calc(50% + 20px);
                    width: calc(100% - 40px);
                    height: 2px;
                    background-color: #e0e0e0;
                    z-index: 0;
                }
                .step-circle {
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    background-color: #e0e0e0;
                    color: #888;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-weight: bold;
                    font-size: 1.1rem;
                    z-index: 1;
                    position: relative;
                    margin-bottom: 8px;
                }
                .step-circle.active {
                    background-color: #800020;
                    color: white;
                }
                .step-circle.completed {
                    background-color: #28a745;
                    color: white;
                }
                .step-title {
                    font-size: 0.9rem;
                    color: #555;
                    font-weight: 500;
                }
                .step-title.active {
                    color: #800020;
                    font-weight: bold;
                }
                .app-main-content {
                    padding: 0 40px 40px;
                    flex-grow: 1;
                }
                .form-section {
                    background-color: #fff;
                    border-radius: 8px;
                    padding: 30px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .form-section h2 {
                    font-size: 1.5rem;
                    color: #333;
                    margin-bottom: 25px;
                    font-weight: bold;
                }
                .form-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 25px 40px;
                }
                .form-group {
                    display: flex;
                    flex-direction: column;
                }
                .form-group label {
                    font-size: 0.9rem;
                    color: #555;
                    margin-bottom: 8px;
                    font-weight: 500;
                }
                .form-group input[type="text"],
                .form-group input[type="tel"],
                .form-group input[type="number"],
                .form-group input[type="date"],
                .form-group textarea,
                .form-group select {
                    padding: 10px 12px;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                    font-size: 1rem;
                    box-sizing: border-box;
                }
                .form-group input:focus,
                .form-group textarea:focus,
                .form-group select:focus {
                    outline: none;
                    border-color: #800020;
                    box-shadow: 0 0 0 2px rgba(128, 0, 32, 0.2);
                }
                .form-group textarea {
                    min-height: 100px;
                    resize: vertical;
                }
                .form-group .required::after {
                    content: '*';
                    color: #ff5722;
                    margin-left: 4px;
                }
                .radio-group {
                    display: flex;
                    gap: 20px;
                    margin-top: 10px;
                    margin-bottom: 15px;
                }
                .radio-item {
                    display: flex;
                    align-items: center;
                    cursor: pointer;
                    font-size: 0.95rem;
                    color: #333;
                }
                .radio-item input[type="radio"] {
                    margin-right: 8px;
                    width: 18px;
                    height: 18px;
                    accent-color: #800020;
                }
                .checkbox-group {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    margin-top: 10px;
                    margin-bottom: 15px;
                }
                .checkbox-item {
                    display: flex;
                    align-items: center;
                    cursor: pointer;
                    font-size: 0.95rem;
                    color: #333;
                }
                .checkbox-item input[type="checkbox"] {
                    margin-right: 8px;
                    width: 18px;
                    height: 18px;
                    accent-color: #800020;
                }
                .form-actions {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 40px;
                    gap: 20px;
                }
                .form-actions button {
                    padding: 12px 25px;
                    border: none;
                    border-radius: 5px;
                    font-size: 1rem;
                    font-weight: bold;
                    cursor: pointer;
                    transition: background-color 0.3s ease, box-shadow 0.3s ease;
                }
                .form-actions .prev-btn {
                    background-color: #f0f0f0;
                    color: #555;
                    border: 1px solid #ccc;
                }
                .form-actions .prev-btn:hover {
                    background-color: #e0e0e0;
                }
                .form-actions .cancel-btn {
                    background: none;
                    color: #800020;
                    border: none;
                    text-decoration: underline;
                    font-weight: normal;
                }
                .form-actions .cancel-btn:hover {
                    color: #600018;
                }
                .form-actions .next-btn {
                    background-color: #800020;
                    color: white;
                }
                .form-actions .next-btn:hover {
                    background-color: #600018;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                }
                .error-message {
                    color: #ff5722;
                    font-size: 0.8rem;
                    margin-top: 5px;
                }
                @media (max-width: 1200px) {
                    .form-grid {
                        grid-template-columns: 1fr;
                    }
                }
                @media (max-width: 768px) {
                    .app-header {
                        flex-direction: column;
                        align-items: flex-start;
                    }
                    .app-nav-links {
                        flex-wrap: wrap;
                        justify-content: center;
                        margin-left: 0;
                        margin-top: 10px;
                    }
                    .form-actions {
                        flex-direction: column;
                        gap: 15px;
                    }
                    .form-actions button {
                        width: 100%;
                    }
                }
            `}</style>
            <header className="app-header">
                <div className="app-header-left">
                    <div className="app-logo-tagline">
                        <span>Your</span>
                        <span>Story</span>
                        <span>Matters</span>
                    </div>
                    <div className="app-absa-logo"></div>
                </div>
                <nav className="app-nav-links">
                    <a href="/dashboard">Dashboard</a>
                    <a href="/application" className="active">Application</a>
                    <a href="#">Documents</a>
                    <a href="#">Payments</a>
                    <a href="#">Resources</a>
                </nav>
                <div className="app-header-right">
                    <button className="icon-btn">{BellIcon}</button>
                    <div className="app-user-info">
                        {UserCircleIcon} Network Navigators
                    </div>
                </div>
            </header>
            <div className="progress-steps">
                {stepTitles.map((title, index) => (
                    <div className="step-item" key={index}>
                        <div className={`step-circle ${currentStep > index + 1 ? 'completed' : currentStep === index + 1 ? 'active' : ''}`}>
                            {index + 1}
                        </div>
                        <div className={`step-title ${currentStep === index + 1 ? 'active' : ''}`}>
                            {title}
                        </div>
                    </div>
                ))}
            </div>
            <main className="app-main-content">
                <div className="form-section">
                    <h2>Step {currentStep}: {stepTitles[currentStep - 1]}</h2>
                    {renderStep()}
                    <div className="form-actions">
                        <button type="button" className="prev-btn" onClick={handlePrevious} disabled={currentStep === 1}>Previous</button>
                        <button type="button" className="cancel-btn" onClick={handleCancel}>Cancel</button>
                        <button type="button" className="next-btn" onClick={handleNext}>
                            {currentStep === totalSteps ? 'Submit' : 'Next'}
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}