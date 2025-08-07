import React from "react";
import vinay from "../images/vinay alva.jpg";
import hana from "../images/hana.jpg";
import sadanand from "../images/sadanand.jpg";
import vasanth from "../images/vasanth.jpg";
import harish from "../images/harish.jpg";
import revathi from "../images/revathi.jpg";
import sachin from "../images/sachin.jpg";
import srikanth from "../images/srikanth.jpg";
import swarna from "../images/swarna.jpg";
import sushan from "../images/sushan.jpg";
import dhanya from "../images/dhanya.jpg";
import sukesh from "../images/sukesh.jpg";
import thilak from "../images/thilak.jpg";
import renaz from "../images/renaz.jpg";
import ramesh from "../images/ramesh.jpg";
import murali from "../images/murali.jpg";
import mamatha from "../images/mamtha.jpg";
import arvind from "../images/arind.jpg";
import althaf from "../images/althaf.jpg";
import padmanaba from "../images/dr padmanaba kamath.png";
import suhan from "../images/dr suhan alva.jpg";
import chaitra from "../images/dr chaithra.jpg";
import bhushan from "../images/dr bhushan.png";
import anirudh from "../images/dr anirudh.jpg";
import arun from "../images/dr arun bhat.jpg";
import anchitha from "../images/dr anchitha.webp";
import nihal from "../images/dr hihal.jpg";
import arjun from "../images/arjun ballal.jpg";
import noor from "../images/dr noor.jpg";

type DoctorCardProps = {
  name: string;
  qualification: string;
  specialization: string;
  image?: string;
};

const DoctorCard: React.FC<DoctorCardProps> = ({ name, qualification, specialization, image }) => (
  <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition flex items-center gap-4 border border-gray-200">
    {image && (
      <img
        src={image}
        alt={name}
        className="w-20 h-20 object-cover rounded-full border border-teal-800"
      />
    )}
    <div>
      <h3 className="text-lg font-bold text-[#004D4A]">{name}</h3>
      <p className="text-sm text-gray-600 italic">{qualification}</p>
      <p className="text-gray-700">{specialization}</p>
    </div>
  </div>
);

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-3xl font-bold text-[#004D4A] mt-10 mb-4">{title}</h2>
);

const DoctorsPage = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-[#004D4A] mb-8 text-center">Our Doctors</h1>

      <SectionTitle title="In-House Consultants" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DoctorCard name="Dr Vinay Alva" qualification="M.B.B.S., M.S, FMAS, DMAS" specialization="General, Endoscopic and Laparoscopic Surgeon" image={vinay}/>
        <DoctorCard name="Dr Hana Shetty" qualification="M.B.B.S., M.S" specialization="OBG, Laparoscopic Surgeon, Gynaecologist and Obstetrician" image={hana}/>
        <DoctorCard name="Dr B Sadanand Naik" qualification="M.B.B.S., M.D., D.N.B" specialization="Consultant Physician" image={sadanand}/>
        <DoctorCard name="Dr Vasanth T" qualification="M.B.B.S., M.D., D.C.H., D.H.H.M" specialization="Consultant Paediatrician" image={vasanth}/>
        <DoctorCard name="Dr Harish Nayak" qualification="M.B.B.S., M.S" specialization="General Surgeon" image={harish}/>
        <DoctorCard name="Dr Revathi Bhat" qualification="M.B.B.S., D.G.O" specialization="Obstetrician and Gynaecologist" image={revathi}/>
        <DoctorCard name="Dr Sachin Shetty" qualification="M.B.B.S., M.S, Ortho" specialization="Orthopedic Surgeon" image={sachin}/>
        <DoctorCard name="Dr Srikantu J" qualification="M.D., D.A" specialization="Anaesthesiologist" image={srikanth}/>
        <DoctorCard name="Dr Swarnarekha" qualification="M.B.B.S., DA, DNB" specialization="Anesthesiologist & Intensivist" image={swarna}/>
        <DoctorCard name="Dr Sushan Shetty" qualification="M.B.B.S., M.S" specialization="Consultant ENT, Head and Neck Surgeon" image={sushan}/>
        <DoctorCard name="Dr Dhanya Hegde" qualification="M.B.B.S., M.D" specialization="Consultant Physician" image={dhanya}/>
        <DoctorCard name="Dr Sukesh" qualification="BAMS, M.S (Ayu)" specialization="Ayurveda Surgeon" image={sukesh}/>
        <DoctorCard name="Dr Thilak Shetty" qualification="M.B.B.S., D.M.R.D, DNB" specialization="Radiologist & Sonologist" image={thilak}/>
        <DoctorCard name="Dr Reenaz Begum" qualification="B.D.S" specialization="Dental Surgeon" image={renaz}/>
      </div>

      <SectionTitle title="On-Call Consultants" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DoctorCard name="Dr Ramesha" qualification="M.B.B.S., D.G.O., DNB" specialization="Obstetrician and Gynaecologist" image={ramesh}/>
        <DoctorCard name="Dr Rashmi" qualification="M.B.B.S., D.G.O" specialization="Obstetrician and Gynaecologist"/>
        <DoctorCard name="Dr Muralikrishna" qualification="M.B.B.S., D.C.H" specialization="Paediatrician" image={murali}/>
        <DoctorCard name="Dr C S Jyothi" qualification="M.B.B.S., D.V.D" specialization="Dermatologist"/>
        <DoctorCard name="Dr Mamatha" qualification="M.B.B.S., D.A" specialization="Anaesthesiologist" image={mamatha}/>
        <DoctorCard name="Dr Arvind Kini" qualification="M.B.B.S., M.S" specialization="Ophthalmologist" image={arvind}/>
        <DoctorCard name="Dr Althaf Khan" qualification="M.S., M.Ch." specialization="Urologist" image={althaf}/>
      </div>

      <SectionTitle title="Visiting Consultants" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DoctorCard name="Dr Vignesh Shenoy" qualification="--" specialization="Ophthalmologist"/>
      </div>

      <SectionTitle title="Cardiologists" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DoctorCard name="Dr Padmanabha Kamath" qualification="M.B.B.S., M.D, DM (Cardiology)" specialization="Cardiologist" image={padmanaba}/>
        <DoctorCard name="Dr Narasimha Pai" qualification="M.B.B.S., M.D, DM (Cardiology)" specialization="Cardiologist"/>
        <DoctorCard name="Dr Praveen Shetty" qualification="M.B.B.S., M.D., D.M." specialization="Cardiologist"/>
        <DoctorCard name="Dr M N Bhat" qualification="M.B.B.S., M.D." specialization="Cardiologist"/>
        <DoctorCard name="Dr Dithesh M" qualification="M.B.B.S., M.D, FAGE, DNB" specialization="Cardiologist"/>
        <DoctorCard name="Dr Sandhyarani" qualification="M.B.B.S." specialization="Cardiologist"/>
      </div>

      <SectionTitle title="Neurologists" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DoctorCard name="Dr Rakshith Shetty" qualification="M.B.B.S., Mch (NIMHANS)" specialization="Neurologist"/>
        <DoctorCard name="Dr Rakshith Kedambady" qualification="M.B.B.S., M.D., D.M" specialization="Neurologist"/>
        <DoctorCard name="Dr Raghavendra BS" qualification="M.B.B.S., M.D., D.M" specialization="Neurologist"/>
        <DoctorCard name="Dr Suhan Alva" qualification="M.B.B.S., M.D." specialization="Neurologist" image={suhan}/>
        <DoctorCard name="Dr Chaithra" qualification="--" specialization="Neurologist" image={chaitra}/>
      </div>

      <SectionTitle title="Nephrologists" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DoctorCard name="Dr Janardhan Kamath" qualification="M.B.B.S., DNB (General, Nephrology)" specialization="Nephrologist / Renal Specialist"/>
        <DoctorCard name="Dr Bhushan Shetty" qualification="M.B.B.S., M.D., D.M" specialization="Nephrologist" image={bhushan}/>
      </div>

      <SectionTitle title="Psychiatrists" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DoctorCard name="Dr Anirudh Shetty" qualification="M.B.B.S., MD, DM (Endocrinology)" specialization="Psychiatrist" image={anirudh}/>
        <DoctorCard name="Dr Arun Bhat" qualification="M.B.B.S., DPM, DNB (Psychiatry)" specialization="Psychiatrist" image={arun}/>
      </div>

      <SectionTitle title="Orthopedicians" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DoctorCard name="Dr Arjun Ballal" qualification="M.B.B.S., M.S" specialization="Orthopedic" image={arjun}/>
        <DoctorCard name="Dr Deepak Pinto" qualification="M.B.B.S., M.S., FRCS" specialization="Orthopedic Specialist"/>
      </div>

      <SectionTitle title="Dermatologists" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DoctorCard name="Dr Anchitha" qualification="M.B.B.S., M.D." specialization="Dermatology, Venereology, Leprosy" image={anchitha}/>
        <DoctorCard name="Dr Nihal Xavier Pinto" qualification="M.B.B.S., M.D." specialization="Dermatology" image={nihal}/>
      </div>

      <SectionTitle title="Oncosurgeons" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DoctorCard name="Dr Noor Mohammed" qualification="M.B.B.S., M.S, DNB" specialization="Oncosurgeon" image={noor}/>
        <DoctorCard name="Dr Sanal" qualification="--" specialization="Oncosurgeon"/>
        <DoctorCard name="Dr Karthik" qualification="--" specialization="Oncosurgeon"/>
      </div>

      <SectionTitle title="Other Specialists" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <DoctorCard name="Dr Ranjith Rao" qualification="--" specialization="Surgical Gastroenterologist"/>
        <DoctorCard name="Dr Suhith Rao" qualification="--" specialization="Paediatric Surgeon"/>
        <DoctorCard name="Dr Surekha Pai" qualification="--" specialization="Ayurveda Consultant"/>
        <DoctorCard name="Dr Saritha" qualification="--" specialization="Yoga and Naturopathy Consultant"/>
        <DoctorCard name="Dr Nikhil S Shetty" qualification="M.B.B.S., M.S, Mch" specialization="Plastic & Reconstructive Surgeon"/>
        <DoctorCard name="Dr Keerthan Ganapathi" qualification="MBBS, MD, DNB" specialization="Pulmonologist"/>
      </div>
    </div>
  );
};

export default DoctorsPage;  