import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Search } from 'lucide-react';

const SearchableSelect = ({ options, value, onChange, name, placeholder, disabled, error }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const wrapperRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        
        if (!value) {
            setSearchTerm('');
        } else {
           
        }
    }, [value]);

    const filteredOptions = options.filter(option =>
        option.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelect = (option) => {
        onChange({ target: { name, value: option } });
        setSearchTerm('');
        setIsOpen(false);
    };

    return (
        <div className="position-relative" ref={wrapperRef}>
            <div
                className={`form-control d-flex align-items-center justify-content-between cursor-pointer ${disabled ? 'bg-light' : 'bg-white'} ${error ? 'is-invalid' : ''}`}
                onClick={() => !disabled && setIsOpen(!isOpen)}
                style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
            >
                <span className={!value ? 'text-muted' : ''}>
                    {value || placeholder}
                </span>
                <ChevronDown size={16} className="text-muted" />
            </div>
            {error && <div className="invalid-feedback d-block">{error}</div>}

            {isOpen && (
                <div className="position-absolute w-100 bg-white border border-top-0 rounded-bottom shadow-sm z-3" style={{ maxHeight: '200px', overflowY: 'auto', top: '100%' }}>
                    <div className="p-2 sticky-top bg-white border-bottom">
                        <div className="input-group input-group-sm">
                            <span className="input-group-text bg-light border-end-0">
                                <Search size={14} />
                            </span>
                            <input
                                type="text"
                                className="form-control border-start-0 focus-ring-0 shadow-none"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                autoFocus
                            />
                        </div>
                    </div>
                    {filteredOptions.length > 0 ? (
                        <ul className="list-unstyled mb-0">
                            {filteredOptions.map((option, index) => (
                                <li
                                    key={index}
                                    className="px-3 py-2 cursor-pointer hover-bg-light"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => handleSelect(option)}
                                    onMouseEnter={(e) => e.target.classList.add('bg-light')}
                                    onMouseLeave={(e) => e.target.classList.remove('bg-light')}
                                >
                                    {option}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="p-3 text-center text-muted small">No results found</div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchableSelect;
