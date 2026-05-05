import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Lock, 
  ArrowRight, 
  CheckCircle2, 
  Stethoscope, 
  Building2, 
  UserCircle 
} from 'lucide-react';

const MultiStepForm = () => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    profession: '',
    city: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleProfessionSelect = (profession) => {
    setFormData(prev => ({ ...prev, profession }));
  };

  const nextStep = (e) => {
    e.preventDefault();
    if (step < 2) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    console.log('Submitting:', formData);
    setIsSubmitted(true);
  };

  const progress = (step / 2) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[32px] shadow-2xl shadow-green-100/50 border border-gray-100 overflow-hidden relative">
        {/* Progress Bar Header */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gray-100">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-[#22C55E]"
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>

        <div className="p-8 md:p-12">
          {!isSubmitted ? (
            <>
              {/* Header */}
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">
                  Affiliate <span className="text-[#22C55E] italic">Application Form</span>
                </h2>
                <p className="text-gray-500 text-lg">
                  Join Oxxy and start earning with patient recommendations
                </p>
                
                {/* Step Indicators */}
                <div className="flex items-center justify-center gap-4 mt-8">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= 1 ? 'bg-[#22C55E] text-white' : 'bg-gray-100 text-gray-400'}`}>
                      1
                    </div>
                    <span className={`text-sm font-medium ${step >= 1 ? 'text-[#22C55E]' : 'text-gray-400'}`}>Basic Details</span>
                  </div>
                  <div className="w-8 h-px bg-gray-200" />
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= 2 ? 'bg-[#22C55E] text-white' : 'bg-gray-100 text-gray-400'}`}>
                      2
                    </div>
                    <span className={`text-sm font-medium ${step >= 2 ? 'text-[#22C55E]' : 'text-gray-400'}`}>Professional Details</span>
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {step === 1 ? (
                  <motion.form
                    key="step1"
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={nextStep}
                    className="space-y-6"
                  >
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-900 border-l-4 border-[#22C55E] pl-4">Your Details</h3>
                      
                      <div className="space-y-4">
                        <div className="relative group">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#22C55E] transition-colors" />
                          <input
                            required
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-[#22C55E] focus:ring-4 focus:ring-green-50 transition-all text-gray-900 placeholder:text-gray-400"
                          />
                        </div>

                        <div className="relative group">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#22C55E] transition-colors" />
                          <input
                            required
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-[#22C55E] focus:ring-4 focus:ring-green-50 transition-all text-gray-900 placeholder:text-gray-400"
                          />
                        </div>

                        <div className="relative group">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#22C55E] transition-colors" />
                          <input
                            required
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email address"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-[#22C55E] focus:ring-4 focus:ring-green-50 transition-all text-gray-900 placeholder:text-gray-400"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 space-y-4">
                      <button
                        type="submit"
                        className="w-full py-5 bg-[#22C55E] hover:bg-[#1da850] text-white font-bold rounded-2xl text-xl shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-300 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                      >
                        Continue <ArrowRight className="w-6 h-6" />
                      </button>
                      <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
                        <Lock className="w-4 h-4" />
                        <span>Your information is safe with us</span>
                      </div>
                    </div>
                  </motion.form>
                ) : (
                  <motion.form
                    key="step2"
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                  >
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-gray-900 border-l-4 border-[#22C55E] pl-4">Professional Details</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[
                          { id: 'doctor', label: 'Doctor', icon: Stethoscope },
                          { id: 'clinic', label: 'Clinic Owner', icon: Building2 },
                          { id: 'professional', label: 'Healthcare Professional', icon: UserCircle },
                        ].map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleProfessionSelect(item.id)}
                            className={`flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all ${
                              formData.profession === item.id 
                                ? 'border-[#22C55E] bg-green-50 text-[#22C55E]' 
                                : 'border-gray-100 bg-gray-50 text-gray-400 hover:border-gray-200 hover:bg-gray-100'
                            }`}
                          >
                            <item.icon className="w-8 h-8" />
                            <span className="text-sm font-bold text-center leading-tight">{item.label}</span>
                          </button>
                        ))}
                      </div>

                      <div className="relative group">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#22C55E] transition-colors" />
                        <input
                          required
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="Enter your city"
                          className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-[#22C55E] focus:ring-4 focus:ring-green-50 transition-all text-gray-900 placeholder:text-gray-400"
                        />
                      </div>
                    </div>

                    <div className="pt-4 space-y-4">
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={prevStep}
                          className="flex-1 py-5 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold rounded-2xl text-xl transition-all"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex-[2] py-5 bg-[#22C55E] hover:bg-[#1da850] text-white font-bold rounded-2xl text-xl shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-300 transition-all transform hover:-translate-y-1"
                        >
                          Submit Application →
                        </button>
                      </div>
                      <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
                        <Lock className="w-4 h-4" />
                        <span>Your information is safe with us</span>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </>
          ) : (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-24 h-24 bg-green-50 text-[#22C55E] rounded-full flex items-center justify-center mx-auto mb-6 transform scale-110">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Application Received!</h3>
              <p className="text-gray-600 mb-10 text-lg max-w-md mx-auto">
                Thank you for applying to the Oxxy Healthcare Affiliate Program. Our team will review your profile and get back to you within 24 hours.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setStep(1);
                  setFormData({ fullName: '', phone: '', email: '', profession: '', city: '' });
                }}
                className="px-8 py-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition shadow-sm"
              >
                Submit another application
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MultiStepForm;
