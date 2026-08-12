import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Youtube, MessageCircle } from 'lucide-react';
import { Logo } from './Navbar';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram', hoverColor: 'hover:text-accent-teal hover:border-accent-teal/25 hover:bg-accent-teal/5' },
    { icon: <Linkedin className="w-5 h-5" />, href: '#', label: 'LinkedIn', hoverColor: 'hover:text-accent-teal hover:border-accent-teal/25 hover:bg-accent-teal/5' },
    { icon: <Youtube className="w-5 h-5" />, href: '#', label: 'YouTube', hoverColor: 'hover:text-accent-teal hover:border-accent-teal/25 hover:bg-accent-teal/5' },
    { icon: <MessageCircle className="w-5 h-5" />, href: '#', label: 'WhatsApp', hoverColor: 'hover:text-accent-teal hover:border-accent-teal/25 hover:bg-accent-teal/5' },
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Business Opportunity', path: '/business-opportunity' },
    { name: 'Training & Growth', path: '/training-growth' },
    { name: 'Our Team', path: '/our-team' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-navy-950 text-slate-400 border-t border-navy-900 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <Link to="/" className="inline-block self-start">
              <Logo light={true} />
            </Link>
            <p className="text-slate-400 font-light leading-relaxed max-w-sm">
              Building skills, connections, and opportunities. NR Ventures Pvt Ltd is dedicated to helping individuals discover and develop their business potential.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-2">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center border border-navy-800 text-slate-400 transition-all duration-300 ${social.hoverColor}`}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-display font-semibold tracking-wider uppercase text-sm">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-200 hover:text-accent-teal transition-colors duration-200 text-sm hover:underline hover:underline-offset-4"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / Contact Info */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-display font-semibold tracking-wider uppercase text-sm">
              Connect
            </h4>
            <p className="text-sm font-light leading-relaxed">
              Have questions about the business opportunity? Connect with our team and let us help you start your journey.
            </p>
            <Link
              to="/contact"
              className="text-accent-teal hover:text-accent-light transition-colors duration-200 text-sm font-medium flex items-center gap-1 group self-start"
            >
              Get in Touch
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-navy-900 pt-8 mt-8 flex flex-col gap-6">
          {/* Disclaimer */}
          <div className="bg-navy-900/50 border border-navy-850 rounded-2xl p-5">
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              <span className="font-semibold text-slate-300">Disclaimer:</span> NR Ventures Pvt Ltd is an independent team/business community website. This website is not the official website of ASORT. Information about the business opportunity should be understood through the appropriate official/company channels.
            </p>
          </div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500 font-light">
              &copy; {currentYear === 2026 ? '2026' : `2026 - ${currentYear}`} NR Ventures Pvt Ltd. All Rights Reserved.
            </p>
            <div className="flex gap-6 text-xs text-slate-500 font-light">
              <a href="#" className="hover:text-slate-300">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
