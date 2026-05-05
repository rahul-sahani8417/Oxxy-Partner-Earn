import React, { useState } from 'react';
import HowToApplySection from './HowToApplySection';
import TestimonialSlider from './TestimonialSlider';
import MultiStepForm from './MultiStepForm';
import {
  Menu,
  X,
  ArrowDown,
  ShieldCheck,
  Wallet,
  Clock,
  Stethoscope,
  TrendingUp,
  BadgeCheck,
  ClipboardPlus,
  Pointer,
  Check,
  MapPin,
  Quote,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Lock,
  AlertTriangle,
  Phone,
  MessageCircle,
  Mail,
  IndianRupee,
  Heart,
  Users,
  Megaphone
} from 'lucide-react';


const AffiliateProgram = () => {
  const [patientsPerDay, setPatientsPerDay] = useState(10);
  const monthlyEarnings = Math.round(patientsPerDay * 0.2 * 500 * 25);
  const yearlyEarnings = monthlyEarnings * 12;
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div id="affiliate" className="font-sans text-text-light bg-white overflow-x-hidden">

      {/* Navbar with Logo */}
      <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/oxxy_logo.png" alt="Oxxy Logo" className="h-10 object-contain" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden sm:flex items-center gap-8 font-medium text-sm text-gray-700">
            <a href="#about" className="hover:text-primary transition-colors">How It Works</a>
            <a href="#benefits" className="hover:text-primary transition-colors">Features</a>
            <a href="#apply-form" className="px-6 py-2.5 bg-primary text-white rounded-full hover:bg-primary-dark transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">Apply Now</a>
          </div>

          {/* Mobile Menu Button */}
          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-primary focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="sm:hidden bg-white border-t border-gray-100 shadow-xl absolute top-20 left-0 w-full flex flex-col p-6 gap-6 font-medium text-lg text-gray-800 transition-all z-40">
            <a
              href="#about"
              className="hover:text-primary border-b border-gray-50 pb-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              How It Works
            </a>
            <a
              href="#benefits"
              className="hover:text-primary border-b border-gray-50 pb-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Features
            </a>
            <a
              href="#apply-form"
              className="px-6 py-3 bg-primary text-white text-center rounded-full hover:bg-primary-dark transition-all shadow-md mt-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Apply Now
            </a>
          </div>
        )}
      </nav>

      {/* 1. Hero Section */}
      <section className="relative pt-28 md:pt-32 pb-12 md:pb-24 px-6 bg-gradient-to-br from-green-50 via-white to-green-50 flex items-center lg:min-h-screen">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="flex flex-col items-start text-left">
            <span className="inline-block bg-white text-primary-dark px-4 md:px-5 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-bold mb-6 md:mb-8 shadow-sm border border-green-100 flex items-center gap-2">
              <span className="text-lg md:text-xl">🇮🇳</span> Exclusive Opportunity for Doctors & Chemists
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-4 md:mb-6 leading-tight text-gray-900 tracking-tight">
              🚀 Join the Oxxy Healthcare <br className="hidden md:block" />
              <span className="text-primary italic">Affiliate Program</span>
            </h1>
            <p className="text-lg md:text-2xl mb-8 md:mb-10 font-medium text-gray-600 max-w-2xl text-left">
              Help your patients save on healthcare while creating a new income stream for your clinic or practice.
            </p>

            <a
              href="#apply-form"
              className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 bg-white text-primary font-bold rounded-2xl text-lg md:text-xl hover:bg-gray-50 transition-all shadow-lg md:shadow-xl hover:shadow-2xl border-2 border-primary transform hover:-translate-y-1 w-full md:w-auto"
            >
              Apply Now — Become a Partner

              <ArrowDown className="ml-2 animate-bounce" />
            </a>
          </div>

          <div className="relative mt-10 lg:mt-0 w-full max-w-xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-teal-custom rounded-3xl transform rotate-3 scale-105 opacity-20 blur-xl"></div>
            <img
              src="/hero-image.png"
              alt="Healthcare Professionals"
              className="relative z-10 w-full h-auto rounded-3xl shadow-2xl border-4 border-white object-cover aspect-[4/3] transform hover:-translate-y-2 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 bg-white border-b border-gray-100 overflow-hidden">
        <div className="max-w-fit md:max-w-7xl mx-auto px-6 w-full flex flex-col md:flex-row justify-start md:justify-between items-start md:items-center gap-6 md:gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-3 font-semibold text-gray-700">
            <ShieldCheck className="text-green-600 text-3xl" />
            100% Data Privacy Compliant
          </div>
          <div className="flex items-center gap-3 font-semibold text-gray-700">
            <Wallet className="text-blue-600 text-3xl" />
            Zero Setup Cost
          </div>
          <div className="flex items-center gap-3 font-semibold text-gray-700">
            <Clock className="text-purple-600 text-3xl" />
            24-Hour Automated Payouts
          </div>
        </div>
      </section>

      {/* 2. Overview Section: "What Is Oxxy?" */}
      <section id="about" className="py-24 px-6 relative bg-white overflow-hidden">
        {/* Subtle decorative background elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-custom/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
          <div className="flex-1 text-left">
            <span className="inline-block bg-primary/10 text-primary-dark px-4 py-1.5 rounded-full text-sm font-bold mb-6 border border-primary/20">The Vision</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6 leading-tight tracking-tight">
              Make Healthcare More Affordable — <span className="text-primary italic">While You Earn</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-light mb-8">
              Oxxy helps patients access affordable healthcare services. As a healthcare partner, you can recommend Oxxy and generate additional revenue while improving patient care.
            </p>
            <div className="flex items-center gap-4 text-primary font-bold bg-green-50/50 p-4 rounded-2xl border border-green-100/50">
              <TrendingUp className="text-3xl" />
              It's practice-growth fueled by genuine patient care.
            </div>
          </div>
          <div className="flex-1 w-full relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-teal-custom blur-2xl opacity-20 rounded-[40px] transform rotate-3 delay-150 transition-all duration-1000"></div>
            <div className="bg-white/80 backdrop-blur-xl border border-white p-8 md:p-10 rounded-[40px] shadow-2xl relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <div className="bg-green-50 rounded-3xl p-6 text-center shadow-inner">
                  <div className="text-4xl md:text-6xl font-bold text-primary mb-2">12,000+</div>
                  <div className="text-xs sm:text-sm font-bold tracking-wider uppercase text-gray-600">Active Clinics</div>
                </div>
                <div className="bg-teal-50 rounded-3xl p-6 text-center shadow-inner">
                  <div className="text-4xl md:text-6xl font-bold text-teal-600 mb-2">2000k+</div>
                  <div className="text-xs sm:text-sm font-bold tracking-wider uppercase text-gray-600">Happy Patients</div>
                </div>
                <div className="col-span-1 sm:col-span-2 bg-gradient-to-r from-gray-50 to-white border border-gray-100 rounded-3xl p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 group hover:border-primary/30 transition-colors text-center sm:text-left">
                  <div>
                    <div className="text-2xl font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">Fantastic ROI</div>
                    <div className="text-xs sm:text-sm text-gray-500 font-medium">For every partnered medical professional</div>
                  </div>
                  <BadgeCheck className="text-primary text-5xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Workflow Section */}
      <section className="py-24 px-6 bg-gray-50 border-t border-b border-gray-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')] opacity-40 mix-blend-multiply"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <span className="inline-block bg-white text-gray-600 px-5 py-2 rounded-full text-sm font-bold mb-6 border border-gray-200 shadow-sm">Simple 3-Step Process</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-24 tracking-tight">
            Seamlessly Fits Your <span className="text-primary italic">Practice</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-12 relative">
            {/* Connecting dashed line - desktop only */}
            <div className="hidden md:block absolute top-[50px] left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-gray-300 -z-10"></div>

            {/* Step 1 */}
            <div className="bg-white rounded-[32px] p-10 border border-gray-100 shadow-lg relative z-10 group hover:-translate-y-4 transition-all duration-300 hover:shadow-2xl hover:border-green-200 mx-auto w-full max-w-sm">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gray-900 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow-lg">1</div>
              <div className="w-24 h-24 bg-green-50 text-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border-[6px] border-white group-hover:scale-110 transition-transform duration-300">
                <ClipboardPlus className="text-4xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Easy to Recommend</h3>
              <p className="text-gray-500 leading-relaxed font-medium">Simply suggest Oxxy to your patients during consultation.</p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-[32px] p-10 border border-gray-100 shadow-lg relative z-10 group hover:-translate-y-4 transition-all duration-300 hover:shadow-2xl hover:border-teal-200 mx-auto w-full max-w-sm">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gray-900 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow-lg">2</div>
              <div className="w-24 h-24 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border-[6px] border-white group-hover:scale-110 transition-transform duration-300">
                <Pointer className="text-4xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">No Extra Work</h3>
              <p className="text-gray-500 leading-relaxed font-medium">No setup, no management — just refer and earn.</p>
            </div>

            {/* Step 3 */}
            <div className="bg-gradient-to-b from-white to-green-50/50 rounded-[32px] p-10 border border-green-100 shadow-xl relative z-10 group hover:-translate-y-4 transition-all duration-300 hover:shadow-2xl transform md:scale-105 border-b-[6px] border-b-primary mx-auto w-full max-w-sm">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow-lg">3</div>
              <div className="w-24 h-24 bg-gradient-to-tr from-primary to-teal-custom text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border-[6px] border-white group-hover:rotate-12 transition-transform duration-300">
                <Wallet className="text-4xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-dark">Earn Additional Income</h3>
              <p className="text-gray-700 leading-relaxed font-semibold">Generate a new revenue stream from patient referrals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Benefits Grid */}
      <section id="benefits" className="bg-gray-50 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Why Become an Oxxy <span className="text-primary italic">Partner?</span>
            </h2>
            <p className="text-lg font-medium text-gray-600">
              Everything you need to grow your practice, retain patients, and unlock new revenue streams.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: IndianRupee, title: 'Earn from patient referrals', desc: 'Generate a reliable income stream for every patient you refer to Oxxy services.' },
              { icon: Heart, title: 'Improve patient affordability', desc: 'Help your patients save significantly on their healthcare and medical expenses.' },
              { icon: Clock, title: 'No operational complexity', desc: 'The program is designed to be zero-effort for you and your clinical staff.' },
              { icon: Stethoscope, title: 'Works for Doctors & Clinics', desc: 'Ideal for Doctors, Nurses, Clinics, and Pharmacies in all specialties.' },
              { icon: ShieldCheck, title: 'Trusted healthcare ecosystem', desc: 'Join India’s largest and most trusted medical network used by millions.' },
              { icon: Users, title: 'Fast onboarding & support', desc: 'Get verified and start earning within 24 hours with dedicated partner support.' },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-green-200 transition-all text-left">
                <div className="w-14 h-14 bg-green-50 text-primary rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Earnings Simulator */}
      <section className="py-24 px-6 bg-[#091524] text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] opacity-20"></div>
        <div className="absolute -top-[20%] -left-[10%] w-96 h-96 bg-primary/30 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[20%] -right-[10%] w-96 h-96 bg-teal-custom/30 rounded-full blur-[120px]"></div>

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-white">
            Calculate Your Additional Income from <span className="text-primary italic">Patient Referrals</span>
          </h2>
          <p className="text-lg text-gray-400 mb-16 max-w-2xl mx-auto">
            See how much your clinic can earn by recommending Oxxy.
          </p>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12 rounded-3xl max-w-3xl mx-auto shadow-2xl">
            <label className="block text-xl font-medium mb-8 text-center">
              Average Daily Patient/Customer Walk-ins: <span className="text-primary font-bold text-3xl ml-2">{patientsPerDay}</span>
            </label>
            <input
              type="range"
              min="5" max="100" step="5"
              value={patientsPerDay}
              onChange={(e) => setPatientsPerDay(e.target.value)}
              className="w-full h-3 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-primary mb-12"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="bg-black/30 p-6 rounded-2xl border border-white/5">
                <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">Projected Monthly Extra Earnings</p>
                <p className="text-4xl font-bold text-white">₹{monthlyEarnings.toLocaleString('en-IN')}</p>
              </div>
              <div className="bg-gradient-to-br from-primary to-teal-custom p-6 rounded-2xl shadow-lg border border-white/20">
                <p className="text-white/80 text-sm font-medium uppercase tracking-wider mb-2">Projected Yearly Total</p>
                <p className="text-4xl font-bold text-white">₹{yearlyEarnings.toLocaleString('en-IN')}</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-6 text-center">
              *Projections are estimates based on a 20% conversion rate of walk-ins and a conservative ₹500 avg. commission per active activation over 25 working days/month.
            </p>
          </div>
        </div>
      </section>

      {/* 4. "Who Is This For?" Section */}
      <section className="bg-green-50/40 py-24 px-6 border-t border-b border-green-100/50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-12">
            Who Is This <span className="text-primary italic">For?</span>
          </h2>

          <div className="bg-white border-t-4 border-primary rounded-3xl shadow-lg p-10 md:p-14 text-left">
            <h3 className="text-2xl font-bold text-center mb-10 text-gray-900">
              This program is ideal for:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {[
                "Doctors",
                "Nurses",
                "Clinics",
                "Pharmacies",
                "Healthcare professionals",
                "Specialists & Consultants"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="text-primary text-sm font-bold" />
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-500 mt-12 text-lg">
              If you regularly interact with patients, you can easily recommend Oxxy and start earning.
            </p>
          </div>
        </div>
      </section>

      {/* 5. City-Level Exclusivity Section */}
      <section className="py-24 px-6 bg-white max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
          Claim Exclusive Rights in Your <span className="text-primary italic">City</span>
        </h2>
        <p className="text-xl text-gray-600 mb-16 max-w-3xl mx-auto font-light">
          Become the exclusive Oxxy partner in your area and maximize your earning potential.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { tier: 'Metro Cities',  desc: 'High density urban areas with massive potential audience.', cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Chennai', 'Hyderabad', 'Pune'], pop: true },
            { tier: 'Tier 2 Cities',  desc: 'Emerging IT and business hubs with rapid growth.', cities: ['Indore', 'Surat', 'Lucknow', 'Kanpur', 'Jaipur', 'Nagpur'], pop: false },
            { tier: 'Tier 3 Cities',  desc: 'Growing districts requiring localized, grassroots impact.', cities: ['Panipat', 'Ujjain', 'Ajmer', 'Bikaner', 'Meerut', 'Agra'], pop: false },
          ].map((tier, idx) => (
            <div key={idx} className={`bg-white rounded-3xl p-10 text-left relative transition-all duration-300 group cursor-pointer ${tier.pop ? 'border-2 border-primary shadow-xl scale-105 z-10' : 'border border-gray-200 shadow-sm mt-4 md:mt-0 max-md:scale-100 max-md:z-0 hover:border-primary hover:shadow-2xl hover:-translate-y-2 hover:z-20'}`}>
              {tier.pop && (
                <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold uppercase tracking-wider py-1.5 px-6 rounded-bl-xl rounded-tr-xl shadow-sm">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors duration-300">{tier.tier}</h3>
              <div className="text-primary font-semibold mb-6 text-sm bg-primary/10 py-2 px-4 rounded-lg inline-block">
                {tier.limit}
              </div>
              <p className="text-gray-600 text-sm mb-6">{tier.desc}</p>
              <ul className="text-gray-700 font-medium space-y-4 mb-8 text-left border-t border-gray-100 pt-6">
                {tier.cities.map((city, cIdx) => (
                  <li key={cIdx} className="flex items-center gap-3">
                    <MapPin className="text-primary text-lg transition-transform duration-300 group-hover:scale-125" />
                    {city}
                  </li>
                ))}
              </ul>
              <a href="#apply-form" className={`block w-full text-center py-3 rounded-xl font-bold transition-all duration-300 ${tier.pop ? 'bg-primary text-white hover:bg-primary-dark shadow-md' : 'bg-gray-100 text-gray-900 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg'}`}>
                Claim Your City
              </a>
            </div>
          ))}
        </div>
      </section>





      <TestimonialSlider />

      <HowToApplySection />

      {/* FAQ Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Frequently Asked <span className="text-primary italic">Questions</span>
            </h2>
            <p className="text-lg text-gray-600">Everything you need to know before joining.</p>
          </div>

          <div className="space-y-4">
            {[
              { q: "Who can join this program?", a: "Doctors, clinics, nurses, pharmacies, and healthcare professionals who interact with patients daily." },
              { q: "How do I earn?", a: "You earn a recurring commission every time a patient uses Oxxy services through your recommendation." },
              { q: "Is there any investment required?", a: "No, it's completely free to join the Oxxy Healthcare Affiliate Program." },
              { q: "How long does verification take?", a: "Our team typically verifies your professional practice or clinic details within 24 hours." },
              { q: "Will this interfere with my standard consultation fees?", a: "No. Oxxy's savings apply to diagnostics, surgeries, and specific network partners. Your clinic's OPD and consultation fees remain entirely under your control." },
              { q: "Do I need technical skills to onboard patients?", a: "Not at all. You or your staff only need a smartphone. The process takes less than 60 seconds per patient using our streamlined partner app." },
              { q: "How and when do I get paid?", a: "Commissions are tracked transparently on your partner dashboard and are deposited directly into your linked bank account every month." },
              { q: "Is patient data secure?", a: "Yes. Oxxy employs bank-level encryption and strict data privacy protocols. We do not sell patient data, ensuring full trust between you and your patients." },
            ].map((faq, idx) => (
              <div key={idx} className="border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 bg-white text-left font-bold text-gray-900 hover:bg-gray-50 flex items-center justify-between focus:outline-none"
                >
                  {faq.q}
                  <ChevronDown className={`transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-primary' : 'text-gray-400'}`} />
                </button>
                <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === idx ? 'max-h-[500px] py-5 border-t border-gray-100 bg-gray-50/50' : 'max-h-0 py-0'}`}>
                  <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>




      {/* 8. Final Call to Action Section */}
      <section className="bg-gradient-to-br from-primary via-teal-custom to-primary-dark py-24 px-6 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex justify-center mb-8">
            <AlertTriangle className="text-6xl text-white/90" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-8 text-white leading-tight">
            Ready to Start Earning from Your <span className="text-green-200 italic">Patient Network?</span>
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-white/90 font-light max-w-3xl mx-auto">
            Join Oxxy today and turn patient recommendations into a reliable income stream.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="#apply-form"
              className="px-10 py-5 bg-white text-primary font-bold rounded-2xl text-xl hover:bg-gray-50 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Apply Now
            </a>
            <a
              href="#apply-form"
              className="px-10 py-5 bg-transparent border-2 border-white/30 text-white font-bold rounded-2xl text-xl hover:bg-white/10 transition-all"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>
      <br />
      <br />
      <br />
      <br />
      <br />





      <section id="apply-form" className="py-24 px-6 bg-gray-50/50 relative">
        <div className="max-w-3xl mx-auto -mt-40 relative z-20">
          <MultiStepForm />
        </div>
      </section>


      {/* 9. Footer */}
      <footer className="bg-[rgba(223,230,239,0.64)] text-[rgb(1,8,18)] text-sm border-t border-black/5 relative">
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">

          {/* Top Section: Logo/Bio & Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 mb-16">

            {/* Left Column: Brand & Bio */}
            <div className="flex flex-col items-start text-left">
              <div className="flex items-center gap-3 mb-6">
                {/* Reusing existing logo */}
                <img src="/oxxy_logo.png" alt="Oxxy" className="h-12 object-contain" />

              </div>
              <p className="text-[rgb(1,8,18)]/70 mb-8 leading-relaxed text-base pr-4">
                India's largest healthcare network bringing affordable and accessible medical services to millions. We help you save on medical bills while building a highly profitable recurring income stream through automated optimization and expert-led execution.
              </p>

              {/* Social Icons (Kept from previous) */}
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center hover:bg-primary transition-colors hover:text-white">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center hover:bg-primary transition-colors hover:text-white">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center hover:bg-primary transition-colors hover:text-white">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center hover:bg-primary transition-colors hover:text-white">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                </a>
              </div>
            </div>

            {/* Middle Column: Protection Plans */}
            <div className="text-left">
              <h4 className="text-[rgb(1,8,18)] font-bold text-[17px] mb-6 tracking-wide">Protection Plans</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-[rgb(1,8,18)]/70 hover:text-[rgb(1,8,18)] transition-colors">Oxxy Everyday Plan</a></li>
                <li><a href="#" className="text-[rgb(1,8,18)]/70 hover:text-[rgb(1,8,18)] transition-colors">Oxxy Vital Plan</a></li>
                <li><a href="#" className="text-[rgb(1,8,18)]/70 hover:text-[rgb(1,8,18)] transition-colors">Oxxy Thrive Plan</a></li>
                <li><a href="#" className="text-[rgb(1,8,18)]/70 hover:text-[rgb(1,8,18)] transition-colors">Oxxy Infinity Plan</a></li>
                <li><a href="#" className="text-[rgb(1,8,18)]/70 hover:text-[rgb(1,8,18)] transition-colors">What is OXXY PLUS PLAN</a></li>
              </ul>
            </div>

            {/* Right Column: Support */}
            <div className="text-left">
              <h4 className="text-[rgb(1,8,18)] font-bold text-[17px] mb-6 tracking-wide">Support</h4>
              <div className="flex flex-col gap-5">
                <a href="tel:8800855340" className="flex items-center gap-4 text-[rgb(1,8,18)]/70 hover:text-[rgb(1,8,18)] transition-colors group">
                  <Phone className="text-[rgb(1,8,18)]/60 group-hover:text-primary transition-colors" />
                  <span>8800855340</span>
                </a>
                <a href="https://wa.me/918800855340" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-[rgb(1,8,18)]/70 hover:text-[rgb(1,8,18)] transition-colors group">
                  <MessageCircle className="text-[rgb(1,8,18)]/60 group-hover:text-primary transition-colors" />
                  <span>8800855340</span>
                </a>
                <a href="mailto:info@oxxy.in" className="flex items-center gap-4 text-[rgb(1,8,18)]/70 hover:text-[rgb(1,8,18)] transition-colors group">
                  <Mail className="text-[rgb(1,8,18)]/60 group-hover:text-primary transition-colors" />
                  <span>info@oxxy.in</span>
                </a>
              </div>
            </div>

          </div>

          <div className="w-full h-px bg-black/5 mb-8"></div>

          {/* Bottom Footer Info */}
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6 text-xs lg:text-sm text-[rgb(1,8,18)]/50">
            <p>© 2026 Oxxy Healthcare. All rights reserved. Built with <span className="text-red-500">❤️</span> for India.</p>

            <div className="flex flex-wrap justify-center lg:justify-end items-center gap-4 lg:gap-6">
              <a href="#" className="hover:text-[rgb(1,8,18)] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[rgb(1,8,18)] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[rgb(1,8,18)] transition-colors">Cookie Policy</a>

              {/* Site Credits (Glassmorphic Pill) */}
              <div className="flex items-center gap-4 bg-black/5 backdrop-blur-xl border border-black/10 rounded-full py-1.5 px-4 shadow-xl hover:bg-black/10 transition-colors lg:ml-2">
                <a href="https://fabulousmedia.in" target="_blank" rel="noreferrer" className="flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity hover:scale-105 duration-300">
                  <img src="/sitecredits/fabulous.png" alt="Fabulous Media" className="h-[20px] w-auto object-contain" />
                </a>
                <div className="h-5 w-px bg-black/20"></div>
                <a href="https://gocommercially.com" target="_blank" rel="noreferrer" className="flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity hover:scale-105 duration-300">
                  <img src="/sitecredits/gocomercially.svg" alt="Go Commercially" className="h-[14px] w-auto object-contain" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default AffiliateProgram;
