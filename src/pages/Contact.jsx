import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone, Mail, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import Button from '../components/Button';

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    city: '',
    interest: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Validation rules
  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    }

    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile Number is required';
    } else if (!/^\d{10}$/.test(formData.mobileNumber.trim().replace(/\D/g, ''))) {
      // Basic 10 digit number validation
      newErrors.mobileNumber = 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.interest) {
      newErrors.interest = 'Please select your area of interest';
    }

    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Simulate API submission
      setIsSubmitted(true);
      setFormData({
        fullName: '',
        mobileNumber: '',
        email: '',
        city: '',
        interest: '',
        message: ''
      });
    }
  };

  // Scroll to form helper for final CTA
  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="pt-20">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-b from-navy-50/50 via-white to-slate-50 py-20 overflow-hidden border-b border-slate-100">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-accent-teal/5 rounded-full filter blur-3xl -z-10" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs md:text-sm font-display font-bold tracking-widest text-accent-teal uppercase mb-4"
          >
            Connect With Us
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-navy-900 leading-tight"
          >
            Interested in <span className="gradient-text">Learning More?</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-slate-600 font-light leading-relaxed max-w-2xl"
          >
            If you are genuinely interested in exploring the opportunity, connect with our team. We will help you understand the next steps.
          </motion.p>
        </div>
      </section>

      {/* FORM & DETAILS GRID */}
      <section ref={formRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Options Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="text-xs md:text-sm font-display font-bold text-accent-teal uppercase tracking-widest block">Communication Options</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-900 mb-2">Direct Channels</h2>
            <p className="text-slate-600 font-light text-sm md:text-base leading-relaxed mb-4">
              Feel free to reach out to our administration team through any of the channels below. We are here to support your onboarding.
            </p>

            <div className="flex flex-col gap-4">
              {/* WhatsApp Option */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex items-center gap-4 hover:shadow-sm transition-shadow duration-300">
                <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <h4 className="font-display font-semibold text-navy-900 text-sm md:text-base leading-none mb-1.5">WhatsApp</h4>
                  <span className="text-xs text-slate-500 font-light block mb-0.5">Chat with our team</span>
                  <span className="font-mono text-xs text-navy-900 font-semibold">+91 XXXXX XXXXX</span>
                </div>
              </div>

              {/* Phone Option */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex items-center gap-4 hover:shadow-sm transition-shadow duration-300">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <h4 className="font-display font-semibold text-navy-900 text-sm md:text-base leading-none mb-1.5">Phone</h4>
                  <span className="text-xs text-slate-500 font-light block mb-0.5">Talk to our team</span>
                  <span className="font-mono text-xs text-navy-900 font-semibold">+91 XXXXX XXXXX</span>
                </div>
              </div>

              {/* Email Option */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex items-center gap-4 hover:shadow-sm transition-shadow duration-300">
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <h4 className="font-display font-semibold text-navy-900 text-sm md:text-base leading-none mb-1.5">Email</h4>
                  <span className="text-xs text-slate-500 font-light block mb-0.5">Send us a message</span>
                  <span className="font-mono text-xs text-navy-900 font-semibold">info@nrventurespvtltd.example.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleSubmit}
                  className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-10 shadow-sm flex flex-col gap-6 text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-display font-semibold text-navy-900 uppercase tracking-wider">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`bg-white border rounded-xl px-4 py-2.5 text-sm outline-none transition-all focus:ring-2 ${
                          errors.fullName
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-200 focus:border-accent-teal focus:ring-accent-teal/20'
                        }`}
                      />
                      {errors.fullName && (
                        <span className="text-xs text-red-500 flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-3 h-3" />
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    {/* Mobile Number */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-display font-semibold text-navy-900 uppercase tracking-wider">Mobile Number *</label>
                      <input
                        type="tel"
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        placeholder="9876543210"
                        className={`bg-white border rounded-xl px-4 py-2.5 text-sm outline-none transition-all focus:ring-2 ${
                          errors.mobileNumber
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-200 focus:border-accent-teal focus:ring-accent-teal/20'
                        }`}
                      />
                      {errors.mobileNumber && (
                        <span className="text-xs text-red-500 flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-3 h-3" />
                          {errors.mobileNumber}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-display font-semibold text-navy-900 uppercase tracking-wider">Email (Optional)</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={`bg-white border rounded-xl px-4 py-2.5 text-sm outline-none transition-all focus:ring-2 ${
                          errors.email
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-200 focus:border-accent-teal focus:ring-accent-teal/20'
                        }`}
                      />
                      {errors.email && (
                        <span className="text-xs text-red-500 flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-3 h-3" />
                          {errors.email}
                        </span>
                      )}
                    </div>

                    {/* City */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-display font-semibold text-navy-900 uppercase tracking-wider">City *</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="New Delhi"
                        className={`bg-white border rounded-xl px-4 py-2.5 text-sm outline-none transition-all focus:ring-2 ${
                          errors.city
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-slate-200 focus:border-accent-teal focus:ring-accent-teal/20'
                        }`}
                      />
                      {errors.city && (
                        <span className="text-xs text-red-500 flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-3 h-3" />
                          {errors.city}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Interest Option */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-display font-semibold text-navy-900 uppercase tracking-wider">Area of Interest *</label>
                    <select
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className={`bg-white border rounded-xl px-4 py-2.5 text-sm outline-none transition-all focus:ring-2 ${
                        errors.interest
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-slate-200 focus:border-accent-teal focus:ring-accent-teal/20'
                      }`}
                    >
                      <option value="">Select your interest</option>
                      <option value="Business Opportunity">Business Opportunity</option>
                      <option value="Products">Products</option>
                      <option value="Both">Both (Opportunity & Products)</option>
                    </select>
                    {errors.interest && (
                      <span className="text-xs text-red-500 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3" />
                        {errors.interest}
                      </span>
                    )}
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-display font-semibold text-navy-900 uppercase tracking-wider">Message (Optional)</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      placeholder="Please add any queries regarding the training schedule or opportunity details."
                      className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent-teal focus:ring-2 focus:ring-accent-teal/20 resize-none"
                    />
                  </div>

                  <Button type="submit" variant="primary" className="w-full justify-center">
                    Connect With Our Team
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-gradient-to-br from-navy-900 to-navy-950 text-white rounded-3xl p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[500px]"
                >
                  <div className="w-16 h-16 rounded-full bg-accent-teal/10 border-2 border-accent-teal flex items-center justify-center text-accent-teal mb-6 shrink-0">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">Request Submitted Successfully</h3>
                  <p className="text-slate-350 font-light max-w-md leading-relaxed text-sm md:text-base mb-8">
                    Thank you for your interest! A member of the NR Ventures Pvt Ltd coordination team will review your submission and contact you via Mobile or WhatsApp within 24-48 business hours.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="secondary" className="bg-white text-navy-900 hover:bg-slate-100">
                    Submit Another Request
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <span className="text-xs md:text-sm font-display font-bold text-accent-teal tracking-widest uppercase mb-4">Take the First Step</span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-navy-900 tracking-tight leading-tight mb-2">Explore. Learn. Connect. Grow.</h2>
          <p className="text-slate-650 font-light text-sm md:text-base leading-relaxed mb-8 max-w-xl">
            You do not have to figure out business development alone. Connect with us, participate in orientation, and build with support.
          </p>
          <Button onClick={scrollToForm} variant="primary" className="flex items-center gap-2">
            I'm Interested
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Contact;
