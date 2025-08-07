'use client'

import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isDepartmentOpen, setIsDepartmentOpen] = useState(false);
  const [isUnitsOpen, setIsUnitsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const menuItems = [
    { name: 'Home', href: '#home' },
    {
      name: 'About',
      submenu: [
        { name: 'About Hospital', href: '#about-hospital' },
        { name: 'Mission and Vision', href: '#mission-vision' },
        { name: 'Messages', href: '#messages' },
      ],
    },
    {
      name: 'Department',
      submenu: [
        { name: 'General Medicine', href: '#general-medicine' },
        { name: 'Paediatrics', href: '#paediatrics' },
        { name: 'Cardiology', href: '#cardiology' },
        { name: 'General, Endoscopic & Laparoscopic Surgery', href: '#laparoscopic-surgery' },
        { name: 'Otorhinolaryngology', href: '#ent' },
        { name: 'Orthopedics', href: '#orthopedics' },
        { name: 'Obstetrics & Gynaecology', href: '#obg' },
        { name: 'Oncology & Oncosurgery', href: '#oncology' },
        { name: 'Dermatology', href: '#dermatology' },
        { name: 'Neurology', href: '#neurology' },
        { name: 'Oromaxillofacial Surgery', href: '#oromaxillofacial' },
        { name: 'Neurosurgery', href: '#neurosurgery' },
        { name: 'Nephrology and Urology', href: '#nephro-urology' },
        { name: 'Emergency Medicine and Trauma Care', href: '#emergency' },
        { name: 'Radiology', href: '#radiology' },
        { name: 'Psychiatry', href: '#psychiatry' },
        { name: 'Dental Surgery', href: '#dental' },
        { name: 'Pain Management & Palliative Care', href: '#pain-care' },
      ],
    },
    {
      name: 'Services',
      submenu: [
        'EMERGENCY & TRAUMA CARE',
        'PHARMACY',
        'LABORATORY',
        'ECG / XRAY / CT SCAN',
        'OT AND LT SERVICES',
        'DIALYSIS',
        'BLOOD BANK',
        'NICU / ICU WITH VENTILATOR',
        'ENDOSCOPY',
        'AMBULANCE SERVICES',
        'PARKING SERVICES',
        'MORTUARY',
        'ULTRASOUND SCANNING',
        'HEALTH CARD',
        'HEALTH PACKAGES',
        'HEALTH INSURANCES',
        "ALVA'S FITNESS ZONE",
        'HOME VISIT',
        'ATM SERVICES',
        'CAFETERIA',
      ].map((title) => ({ 
        name: title, 
        href: `#${title.toLowerCase().replace(/\s|\/|'/g, '-').replace(/--+/g, '-')}` 
      })),
    },
    {
      name: 'Our Units',
      submenu: [
        { name: 'AARC', href: '#aasare' },
        { name: 'Alvas Punar Janma', href: '#punar' },
      ],
    },
    { name: 'Doctors', href: '#doctors' },
  ];

  return (
    <header className="bg-white backdrop-blur-md border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-16">
          <nav className="hidden md:flex space-x-10">
            {menuItems.map((item) =>
              item.submenu ? (
                <div key={item.name} className="relative group">
                  <button className="text-[17px] font-medium text-gray-700 hover:text-blue-600 relative group inline-flex items-center transition-colors duration-300">
                    {item.name}
                    <ChevronDown size={16} className="ml-1 transition-transform group-hover:rotate-180" />
                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
                  </button>
                  <div className="absolute top-full left-0 bg-white shadow-xl rounded-lg py-2 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50 min-w-[250px] max-h-[300px] overflow-y-auto border border-gray-100">
                    {item.submenu.map((sub) => (
                      <a
                        key={sub.name}
                        href={sub.href}
                        className="block whitespace-nowrap px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-md transition-colors duration-200"
                      >
                        {sub.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-[17px] font-medium text-gray-700 hover:text-blue-600 relative group transition-colors duration-300"
                >
                  {item.name}
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
                </a>
              )
            )}
          </nav>
          
          {/* Mobile Menu Icon */}
          <div className="md:hidden absolute right-4 top-4">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none transition-colors duration-300"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-md border-t border-gray-100 max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col p-4 space-y-2">
            {menuItems.map((item) =>
              item.submenu ? (
                <div key={item.name}>
                  <button
                    onClick={() => {
                      if (item.name === 'About') setIsAboutOpen(!isAboutOpen);
                      if (item.name === 'Department') setIsDepartmentOpen(!isDepartmentOpen);
                      if (item.name === 'Our Units') setIsUnitsOpen(!isUnitsOpen);
                      if (item.name === 'Services') setIsServicesOpen(!isServicesOpen);
                    }}
                    className="w-full text-left text-base font-medium text-gray-800 hover:text-blue-600 py-2 px-2 rounded-md transition-colors flex items-center justify-between"
                  >
                    {item.name}
                    <ChevronDown
                      size={18}
                      className={`transition-transform ${
                        (item.name === 'About' && isAboutOpen) ||
                        (item.name === 'Department' && isDepartmentOpen) ||
                        (item.name === 'Our Units' && isUnitsOpen) ||
                        (item.name === 'Services' && isServicesOpen)
                          ? 'rotate-180'
                          : ''
                      }`}
                    />
                  </button>
                  {((item.name === 'About' && isAboutOpen) ||
                    (item.name === 'Department' && isDepartmentOpen) ||
                    (item.name === 'Our Units' && isUnitsOpen) ||
                    (item.name === 'Services' && isServicesOpen)) && (
                    <div className="ml-4 space-y-1 border-l border-gray-200 pl-4 py-1">
                      {item.submenu.map((sub) => (
                        <a
                          key={sub.name}
                          href={sub.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="block whitespace-nowrap text-sm text-gray-600 py-2 hover:text-blue-600 transition-colors"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-base font-medium text-gray-800 hover:text-blue-600 py-2 px-2 rounded-md transition-colors"
                >
                  {item.name}
                </a>
              )
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;