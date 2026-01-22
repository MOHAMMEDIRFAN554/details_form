import React from 'react';

const Step3Review = ({ formData }) => {
    return (
        <div className="animate-fade-in">
            <h4 className="mb-4">Review Your Information</h4>

            <div className="card mb-3">
                <div className="card-header bg-light fw-bold">
                    Personal Information
                </div>
                <ul className="list-group list-group-flush">
                    <li className="list-group-item d-flex justify-content-between">
                        <span className="text-muted">Full Name</span>
                        <span className="fw-medium">{formData.fullName}</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between">
                        <span className="text-muted">Date of Birth</span>
                        <span className="fw-medium">{formData.dob}</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between">
                        <span className="text-muted">Email</span>
                        <span className="fw-medium">{formData.email}</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between">
                        <span className="text-muted">Gender</span>
                        <span className="fw-medium text-capitalize">{formData.gender}</span>
                    </li>
                </ul>
            </div>

            <div className="card">
                <div className="card-header bg-light fw-bold">
                    Address Information
                </div>
                <ul className="list-group list-group-flush">
                    <li className="list-group-item d-flex justify-content-between">
                        <span className="text-muted">Address Line 1</span>
                        <span className="fw-medium text-end">{formData.address1}</span>
                    </li>
                    {formData.address2 && (
                        <li className="list-group-item d-flex justify-content-between">
                            <span className="text-muted">Address Line 2</span>
                            <span className="fw-medium text-end">{formData.address2}</span>
                        </li>
                    )}
                    <li className="list-group-item d-flex justify-content-between">
                        <span className="text-muted">Country</span>
                        <span className="fw-medium">{formData.country}</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between">
                        <span className="text-muted">City</span>
                        <span className="fw-medium">{formData.city}</span>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Step3Review;
