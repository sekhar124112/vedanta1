import React from 'react';
import { FileText, ClipboardList, Clock, User, Phone, CreditCard, Home, MapPin, Mail } from 'lucide-react';

const AdmissionProcessPage = () => {
  const steps = [
    {
      icon: <FileText className="h-8 w-8 text-blue-700" />,
      title: 'Step 1: Registration',
      description: 'Visit our reception desk with your doctor\'s admission advice and valid ID proof for registration.'
    },
    {
      icon: <ClipboardList className="h-8 w-8 text-blue-700" />,
      title: 'Step 2: Document Verification',
      description: 'Submit necessary documents including ID proof, doctor\'s referral, and any previous medical records.'
    },
    {
      icon: <CreditCard className="h-8 w-8 text-blue-700" />,
      title: 'Step 3: Admission Formalities',
      description: 'Complete the admission formalities, including consent forms and deposit payment as per the estimated treatment cost.'
    },
    {
      icon: <User className="h-8 w-8 text-blue-700" />,
      title: 'Step 4: Room Allocation',
      description: 'Our staff will assist you with room allocation based on availability and your preference (General Ward, Private Room, Deluxe Room, etc.).'
    },
    {
      icon: <Clock className="h-8 w-8 text-blue-700" />,
      title: 'Step 5: Medical Assessment',
      description: 'Our medical team will conduct initial assessments and prepare you for the required treatment or procedure.'
    }
  ];

  const requiredDocuments = [
    'Valid Photo ID Proof (Aadhar Card/Passport/Driving License)',
    'Doctor\'s Admission Advice',
    'Previous Medical Records'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-400 to-teal-400 text-white py-16 shadow-lg">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Admission Process</h1>
          <p className="text-xl text-blue-100 text-center max-w-3xl mx-auto">
            A simple and transparent process for your comfortable hospital stay
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Admission Steps */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-12 border border-white/20">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Admission Process</h2>
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col md:flex-row gap-6 items-start">
                <div className="bg-blue-50 p-4 rounded-full">
                  {step.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Required Documents */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <FileText className="h-6 w-6 text-blue-600 mr-2" />
              Required Documents
            </h2>
            <ul className="space-y-3">
              {requiredDocuments.map((doc, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span className="text-gray-700">{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Need Help?</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <Phone className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">Emergency</h4>
                  <p className="text-gray-600">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start">
                <Home className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">OPD Hours</h4>
                  <p className="text-gray-600">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">Location</h4>
                  <p className="text-gray-600"># 15-11-154, Near Best Price, Mangalagiri Road, Guntur, Andhra Pradesh - 522001</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800">Email</h4>
                  <p className="text-gray-600">info@vedantahospitals.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Important Notes</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Please report at least 2 hours before the scheduled admission time.</li>
            <li>Carry all necessary documents to avoid delays in the admission process.</li>
            <li>For planned admissions, please confirm your admission one day in advance.</li>
            <li>For emergency admissions, our team will assist with all necessary formalities.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdmissionProcessPage;
