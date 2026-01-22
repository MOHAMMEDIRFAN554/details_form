import React from 'react';

const Step1Personal = ({ formData, onChange, errors }) => {
    return (
        <div className="animate-fade-in">
            <h4 className="mb-4">Personal Information</h4>

            <div className="mb-3">
                <label htmlFor="fullName" className="form-label">Full Name <span className="text-danger">*</span></label>
                <input
                    type="text"
                    className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={onChange} 
                    placeholder="e.g. John Doe"
                />
                {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
            </div>

            <div className="mb-3">
                <label htmlFor="dob" className="form-label">Date of Birth <span className="text-danger">*</span></label>
                <input
                    type="date"
                    className={`form-control ${errors.dob ? 'is-invalid' : ''}`}
                    id="dob"
                    name="dob"
                    value={formData.dob}
                    onChange={onChange}
                    max={new Date().toISOString().split('T')[0]} 
                />
                {errors.dob && <div className="invalid-feedback">{errors.dob}</div>}
            </div>

            <div className="mb-3">
                <label htmlFor="email" className="form-label">Email Address <span className="text-danger">*</span></label>
                <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={onChange}
                    placeholder="john@example.com"
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            <div className="mb-3">
                <label className="form-label">Gender <span className="text-danger">*</span></label>
                <div className={`d-flex gap-3 ${errors.gender ? 'is-invalid' : ''}`}>
                    <div className="form-check">
                        <input
                            className={`form-check-input ${errors.gender ? 'is-invalid' : ''}`}
                            type="radio"
                            name="gender"
                            id="genderMale"
                            value="male"
                            checked={formData.gender === 'male'}
                            onChange={onChange}
                        />
                        <label className="form-check-label" htmlFor="genderMale">
                            Male
                        </label>
                    </div>
                    <div className="form-check">
                        <input
                            className={`form-check-input ${errors.gender ? 'is-invalid' : ''}`}
                            type="radio"
                            name="gender"
                            id="genderFemale"
                            value="female"
                            checked={formData.gender === 'female'}
                            onChange={onChange}
                        />
                        <label className="form-check-label" htmlFor="genderFemale">
                            Female
                        </label>
                    </div>
                    <div className="form-check">
                        <input
                            className={`form-check-input ${errors.gender ? 'is-invalid' : ''}`}
                            type="radio"
                            name="gender"
                            id="genderOther"
                            value="other"
                            checked={formData.gender === 'other'}
                            onChange={onChange}
                        />
                        <label className="form-check-label" htmlFor="genderOther">
                            Other
                        </label>
                    </div>
                </div>
                {errors.gender && <div className="text-danger small mt-1">{errors.gender}</div>}
            </div>
        </div>
    );
};

export default Step1Personal;
