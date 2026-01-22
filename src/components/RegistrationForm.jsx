import React, { useState } from 'react';
import StepIndicator from './StepIndicator';
import { ArrowRight, ArrowLeft, Save } from 'lucide-react';
import Step1Personal from './Step1Personal';
import Step2Address from './Step2Address';
import Step3Review from './Step3Review';

const steps = [
    { id: 1, label: 'Personal' },
    { id: 2, label: 'Address' },
    { id: 3, label: 'Review' },
];

const RegistrationForm = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        fullName: '',
        dob: '',
        email: '',
        gender: '',
        address1: '',
        address2: '',
        country: '',
        city: '',
    });
    const [errors, setErrors] = useState({});

    const validateStep = (step) => {
        const newErrors = {};
        let isValid = true;

        if (step === 1) {
            if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
            if (!formData.dob) {
                newErrors.dob = 'Date of Birth is required';
            } else {
                const selectedDate = new Date(formData.dob);
                const today = new Date();
                if (selectedDate > today) newErrors.dob = 'Date cannot be in the future';
            }
            if (!formData.email.trim()) {
                newErrors.email = 'Email is required';
            } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
                newErrors.email = 'Email is invalid';
            }
            if (!formData.gender) newErrors.gender = 'Gender is required';
        }

        if (step === 2) {
            if (!formData.address1.trim()) newErrors.address1 = 'Address Line 1 is required';
            if (!formData.country) newErrors.country = 'Country is required';
            if (!formData.city) newErrors.city = 'City is required';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            isValid = false;
        } else {
            setErrors({});
        }

        return isValid;
    };

    const handleNext = () => {
        if (validateStep(currentStep)) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
        if (name === 'country') {
            setFormData(prev => ({ ...prev, city: '' }));
        }
    }

    const handleSubmit = () => {
        console.log('Final Form Data:', formData);
        alert('Form Submitted successfully!');
        setFormData({
            fullName: '',
            dob: '',
            email: '',
            gender: '',
            address1: '',
            address2: '',
            country: '',
            city: '',
        });
        setCurrentStep(1);
    }

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <Step1Personal formData={formData} onChange={handleChange} errors={errors} />;
            case 2:
                return <Step2Address formData={formData} onChange={handleChange} errors={errors} />;
            case 3:
                return <Step3Review formData={formData} />;
            default:
                return null;
        }
    };

    return (
        <div className="container" >
            <div className="card border-0 shadow-lg">
                <div className="card-body p-5">
                    <h2 className="text-center mb-4 text-primary fw-bold">Registration</h2>
                    <StepIndicator currentStep={currentStep} steps={steps} />

                    <div className="mt-4">
                        {renderStep()}
                    </div>

                    <div className="d-flex justify-content-between mt-4">
                        <button
                            className={`btn btn-outline-secondary d-flex align-items-center gap-2 ${currentStep === 1 ? 'invisible' : ''}`}
                            onClick={handleBack}
                        >
                            <ArrowLeft size={18} /> Back
                        </button>

                        {currentStep < steps.length ? (
                            <button
                                className="btn btn-primary d-flex align-items-center gap-2"
                                onClick={handleNext}
                            >
                                Next <ArrowRight size={18} />
                            </button>
                        ) : (
                            <button
                                className="btn btn-success d-flex align-items-center gap-2"
                                onClick={handleSubmit}
                            >
                                Submit <Save size={18} />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegistrationForm;
