import React from 'react';
import { Clock, Calendar, Phone, MapPin, User, Stethoscope, Award, Languages } from 'lucide-react';
import { doctors } from '../data/doctors';

const VisitingHoursPage = () => {
  // Process doctors data - remove FNB and Fetal Medicine for Dr. M. Padmaja
  const processedDoctors = doctors.map(doctor => {
    if (doctor.name === 'Dr. M. Padmaja') {
      return {
        ...doctor,
        education: doctor.education.replace(', FNB', ''),
        achievements: doctor.achievements?.filter(a => a !== 'Fetal Medicine') || []
      };
    }
    return doctor;
  });

  // Group processed doctors by specialty for better organization
  const doctorsBySpecialty = processedDoctors.reduce((acc, doctor) => {
    if (!acc[doctor.specialty]) {
      acc[doctor.specialty] = [];
    }
    acc[doctor.specialty].push(doctor);
    return acc;
  }, {} as Record<string, typeof doctors>);

  const formatAvailability = (availability: string) => {
    // Parse and format the availability string for better display
    return availability.split(',').map(time => time.trim());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-400 to-teal-400 text-white py-16 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Doctor Availability
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Find the visiting hours and availability of our expert doctors across all specialties
            </p>
          </div>
        </div>
      </div>

      {/* General Information */}
      <div className="container mx-auto px-4 py-12">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-12 border border-white/20">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Clock className="h-6 w-6 text-blue-700 mr-3" />
            General Visiting Guidelines
          </h2>
          <div className="grid m
          d:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Hospital Hours</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <Calendar className="h-4 w-4 text-blue-500 mr-2" />
                  Monday - Saturday: 24/7 Emergency Services
                </li>
                <li className="flex items-center">
                  <Clock className="h-4 w-4 text-blue-500 mr-2" />
                  OPD Hours: 9:00 AM - 6:00 PM
                </li>
                <li className="flex items-center">
                  <Phone className="h-4 w-4 text-blue-500 mr-2" />
                  Emergency: Available 24/7
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Important Notes</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Please arrive 15 minutes before your appointment</li>
                <li>• Bring all relevant medical documents</li>
                <li>• Emergency cases are prioritized</li>
                <li>• Consultation fees may vary by doctor</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Doctors by Specialty */}
        <div className="space-y-20">
          {Object.entries(doctorsBySpecialty).map(([specialty, specialtyDoctors]) => (
            <div key={specialty} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-400 to-teal-400 text-white py-6">
                <h2 className="text-3xl font-bold flex items-center">
                  <Stethoscope className="h-6 w-6 mr-4" />
                  {specialty}
                </h2>
                <p className="text-teal-100 mt-2">
                  {specialtyDoctors.length} doctor{specialtyDoctors.length > 1 ? 's' : ''} available
                </p>
              </div>
              
              <div className="p-6">
                <div className="grid gap-6">
                  {specialtyDoctors.map((doctor, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex flex-col lg:flex-row gap-6">
                        {/* Doctor Image */}
                        <div className="flex-shrink-0">
                          <img
                            src={doctor.image}
                            alt={doctor.name}
                            className="w-32 h-32 rounded-full object-cover border-4 border-blue-100"
                          />
                        </div>
                        
                        {/* Doctor Information */}
                        <div className="flex-grow">
                          <div className="grid lg:grid-cols-2 gap-6">
                            {/* Left Column */}
                            <div>
                              <h3 className="text-xl font-bold text-gray-800 mb-2">{doctor.name}</h3>
                              <p className="text-blue-600 font-medium mb-3">{doctor.education}</p>
                              
                              <div className="space-y-2 text-sm text-gray-600">
                                <div className="flex items-center">
                                  <Award className="h-4 w-4 text-blue-500 mr-2" />
                                  <span>{doctor.experience} Experience</span>
                                </div>
                                <div className="flex items-center">
                                  <User className="h-4 w-4 text-blue-500 mr-2" />
                                  <span>{doctor.patients} Patients Treated</span>
                                </div>
                                <div className="flex items-center">
                                  <MapPin className="h-4 w-4 text-blue-500 mr-2" />
                                  <span>{doctor.location}</span>
                                </div>
                                <div className="flex items-center">
                                  <Languages className="h-4 w-4 text-blue-500 mr-2" />
                                  <span>{doctor.languages.join(', ')}</span>
                                </div>
                              </div>
                            </div>
                            
                            {/* Right Column - Visiting Hours */}
                            <div>
                              <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                                <Clock className="h-5 w-5 text-blue-600 mr-2" />
                                Visiting Hours
                              </h4>
                              
                              <div className="bg-sky-25 rounded-lg p-4 mb-4">
                                {formatAvailability(doctor.availability).map((time, timeIndex) => (
                                  <div key={timeIndex} className="text-gray-700 font-medium">
                                    {time}
                                  </div>
                                ))}
                              </div>
                              
                              <div className="space-y-2 text-sm mt-4">
                                {/* Spacing for layout */}
                              </div>
                            </div>
                          </div>
                          
                          {/* Specializations */}
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <h5 className="text-sm font-semibold text-gray-700 mb-2">Specializations:</h5>
                            <div className="flex flex-wrap gap-2">
                              {doctor.achievements.map((achievement, achIndex) => (
                                <span
                                  key={achIndex}
                                  className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
                                >
                                  {achievement}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VisitingHoursPage;
