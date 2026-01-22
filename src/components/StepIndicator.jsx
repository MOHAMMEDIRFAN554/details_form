import React from 'react';
import { Check, Circle } from 'lucide-react';

const StepIndicator = ({ currentStep, steps }) => {
    return (
        <div className="d-flex justify-content-between align-items-center mb-4 position-relative">
            <div className="position-absolute top-50 start-0 w-100 translate-middle-y" style={{ zIndex: 0 }}>
                <div className="progress" style={{ height: '3px' }}>
                    <div
                        className="progress-bar bg-primary"
                        role="progressbar"
                        style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                        aria-valuenow={((currentStep - 1) / (steps.length - 1)) * 100}
                        aria-valuemin="0"
                        aria-valuemax="100"
                    ></div>
                </div>
            </div>

            {steps.map((step, index) => {
                const stepNum = index + 1;
                const isActive = stepNum === currentStep;
                const isCompleted = stepNum < currentStep;

                return (
                    <div key={stepNum} className="d-flex flex-column align-items-center position-relative" style={{ zIndex: 1, backgroundColor: '#f8f9fa' }}> {/* bg-light match */}
                        <div
                            className={`rounded-circle d-flex align-items-center justify-content-center border border-2 ${isActive || isCompleted ? 'border-primary bg-primary text-white' : 'border-secondary bg-white text-secondary'}`}
                            style={{ width: '40px', height: '40px', transition: 'all 0.3s' }}
                        >
                            {isCompleted ? <Check size={20} /> : <span>{stepNum}</span>}
                        </div>
                        <span className={`small mt-1 fw-bold ${isActive ? 'text-primary' : 'text-secondary'}`}>
                            {step.label}
                        </span>
                    </div>
                );
            })}
        </div>
    );
};

export default StepIndicator;
