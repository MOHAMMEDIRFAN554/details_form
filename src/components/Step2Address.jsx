import React, { useState, useEffect } from 'react';
import SearchableSelect from './SearchableSelect';

const Step2Address = ({ formData, onChange, errors }) => {
    const [countries, setCountries] = useState([]);
    const [cities, setCities] = useState([]);
    const [loadingCountries, setLoadingCountries] = useState(false);
    const [loadingCities, setLoadingCities] = useState(false);
    const [apiError, setApiError] = useState(null);

    useEffect(() => {
        const fetchCountries = async () => {
            setLoadingCountries(true);
            try {
                const response = await fetch('https://countriesnow.space/api/v0.1/countries');
                const data = await response.json();
                if (!data.error) {
                    setCountries(data.data);
                } else {
                    setApiError('Failed to load countries');
                }
            } catch (err) {
                setApiError('Failed to load countries');
            } finally {
                setLoadingCountries(false);
            }
        };

        fetchCountries();
    }, []);

    useEffect(() => {
        if (formData.country && countries.length > 0) {
            const selectedCountryData = countries.find(c => c.country === formData.country);
            if (selectedCountryData) {
                setCities(selectedCountryData.cities);
            } else {
                setCities([]);
            }
        } else {
            setCities([]);
        }
    }, [formData.country, countries]);

    return (
        <div className="animate-fade-in">
            <h4 className="mb-4">Address Information</h4>

            {apiError && <div className="alert alert-danger">{apiError}</div>}

            <div className="mb-3">
                <label htmlFor="address1" className="form-label">Address Line 1 <span className="text-danger">*</span></label>
                <input
                    type="text"
                    className={`form-control ${errors.address1 ? 'is-invalid' : ''}`}
                    id="address1"
                    name="address1"
                    value={formData.address1}
                    onChange={onChange}
                    placeholder="Street address, P.O. box"
                />
                {errors.address1 && <div className="invalid-feedback">{errors.address1}</div>}
            </div>

            <div className="mb-3">
                <label htmlFor="address2" className="form-label">Address Line 2 <span className="text-muted">(Optional)</span></label>
                <input
                    type="text"
                    className="form-control"
                    id="address2"
                    name="address2"
                    value={formData.address2}
                    onChange={onChange}
                    placeholder="Apartment, suite, unit, etc."
                />
            </div>

            <div className="row">
                <div className="col-md-6 mb-3">
                    <label htmlFor="country" className="form-label">Country <span className="text-danger">*</span></label>
                    <SearchableSelect
                        name="country"
                        value={formData.country}
                        onChange={onChange}
                        options={countries.map(c => c.country)}
                        placeholder="Select Country"
                        disabled={loadingCountries}
                        error={errors.country}
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label htmlFor="city" className="form-label">City <span className="text-danger">*</span></label>
                    <SearchableSelect
                        name="city"
                        value={formData.city}
                        onChange={onChange}
                        options={cities}
                        placeholder="Select City"
                        disabled={!formData.country || loadingCities}
                        error={errors.city}
                    />
                </div>
            </div>
        </div>
    );
};

export default Step2Address;
