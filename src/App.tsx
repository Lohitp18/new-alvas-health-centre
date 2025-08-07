import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/navbar';
import Header from './components/header';
import Hero from './pages/Main';
import Footer from './components/footer';
import Department from "./pages/department";
import Aasare from './pages/aasare';
import ContactPage1 from './pages/asthetic';
import ContactPage2 from './pages/BloodTests';
import ContactPage3 from './pages/CancerPostOpCare';
import ContactPage4 from './pages/DaycareFacility';
import ContactPage5 from './pages/Doctors';
import ContactPage6 from './pages/ElderlyCare';
import ContactPage7 from './pages/ExpertConsultation';
import ContactPage8 from './pages/Helpers';
import ContactPage9 from './pages/MedicalEquipment';
import ContactPage10 from './pages/Medicines';
import ContactPage11 from './pages/Nurses';
import ContactPage12 from './pages/PalliativeCare';
import ContactPage13 from './pages/Physiotherapists';
import ContactPage14 from './pages/punarjanma';
import ContactPage15 from './pages/Vaccination';
import ContactPage16 from './pages/medicine/Cardiology';
import ContactPage17 from './pages/medicine/DentalSurgery';
import ContactPage18 from './pages/medicine/Dermatology';
import ContactPage19 from './pages/medicine/EmergencyMedicine';
import ContactPage20 from './pages/medicine/ENT';
import ContactPage21 from './pages/medicine/GeneralMedicine';
import ContactPage22 from './pages/medicine/GeneralSurgery';
import ContactPage23 from './pages/medicine/NephrologyUrology';
import ContactPage24 from './pages/medicine/Neurology';
import ContactPage25 from './pages/medicine/Neurosurgery';
import ContactPage26 from './pages/medicine/ObstetricsGynecology';
import ContactPage27 from './pages/medicine/Oncology';
import ContactPage28 from './pages/medicine/OromaxillofacialSurgery';
import ContactPage29 from './pages/medicine/Orthopedics';
import ContactPage30 from './pages/medicine/Paediatrics';
import ContactPage31 from './pages/medicine/PainPalliativeCare';
import ContactPage32 from './pages/medicine/Psychiatry';
import ContactPage33 from './pages/medicine/Radiology';
import Service from './pages/Services';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <Navbar />
        <Header />

        {/* Navbar */}
        

        {/* Main Content */}
        <main className="w-full">
          <div className="max-w-[2000px] mx-auto">

            <Routes>
              <Route path="/" element={<Hero />} />
              <Route path="/aasare" element={<Aasare />} />
              <Route path="/department" element={<Department />} />
              <Route path="/asthetic" element={<ContactPage1 />} />
              <Route path="/bloodtests" element={<ContactPage2 />} />
              <Route path="/cancer" element={<ContactPage3 />} />
              <Route path="/daycare" element={<ContactPage4 />} />
              <Route path="/doctor" element={<ContactPage5 />} />
              <Route path="/elderly" element={<ContactPage6 />} />
              <Route path="/expcon" element={<ContactPage7 />} />
              <Route path="/helper" element={<ContactPage8 />} />
              <Route path="/medeq" element={<ContactPage9 />} />
              <Route path="/medicines" element={<ContactPage10 />} />
              <Route path="/nurses" element={<ContactPage11 />} />
              <Route path="/pallicare" element={<ContactPage12 />} />
              <Route path="/phyther" element={<ContactPage13 />} />
              <Route path="/punar" element={<ContactPage14 />} />
              <Route path="/vac" element={<ContactPage15 />} />
              <Route path="/card" element={<ContactPage16 />} />
              <Route path="/dentsug" element={<ContactPage17 />} />
              <Route path="/derma" element={<ContactPage18 />} />
              <Route path="/emrmed" element={<ContactPage19 />} />
              <Route path="/ent" element={<ContactPage20 />} />
              <Route path="/genmed" element={<ContactPage21 />} />
              <Route path="/gensurg" element={<ContactPage22 />} />
              <Route path="/nephro" element={<ContactPage23 />} />
              <Route path="/neuro" element={<ContactPage24 />} />
              <Route path="/neurosurg" element={<ContactPage25 />} />
              <Route path="/obsgyn" element={<ContactPage26 />} />
              <Route path="/oncology" element={<ContactPage27 />} />
              <Route path="/oromax" element={<ContactPage28 />} />
              <Route path="/ortho" element={<ContactPage29 />} />
              <Route path="/paedi" element={<ContactPage30 />} />
              <Route path="/pain" element={<ContactPage31 />} />
              <Route path="/pych" element={<ContactPage32 />} />
              <Route path="/radio" element={<ContactPage33 />} />
              <Route path="/services" element={<Service />} />
            </Routes>

          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
