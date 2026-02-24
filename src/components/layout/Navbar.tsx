import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { name: 'Home', path: '/' },
    {
        name: 'About Us',
        path: '/about',
        dropdown: [
            { name: 'Vision & Mission', path: '/about#vision' },
            { name: "Principal's Message", path: '/about#principal' },
            { name: 'History', path: '/about#history' },
            { name: 'Management', path: '/about#management' }
        ]
    },
    {
        name: 'Academics',
        path: '/academics',
        dropdown: [
            { name: 'Curriculum', path: '/academics#curriculum' },
            { name: 'Departments', path: '/academics#departments' },
            { name: 'Examination', path: '/academics#examination' }
        ]
    },
    { name: 'Admissions', path: '/admissions' },
    {
        name: 'Facilities',
        path: '/facilities',
        dropdown: [
            { name: 'Specialized Labs', path: '/facilities/labs' },
            { name: 'Sports Complex', path: '/facilities/sports' },
            { name: 'Co-Curricular', path: '/facilities/extracurricular' }
        ]
    },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
];

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <>
            {/* Top Bar - Contact Info (Hidden on mobile) */}
            <div className="hidden md:flex justify-between items-center bg-primary-900 text-white px-8 py-2 text-sm font-medium">
                <div className="flex space-x-6">
                    <a href="mailto:info@dpsmodern.edu" className="flex items-center hover:text-gold-300 transition-colors">
                        <Mail size={16} className="mr-2" /> info@dpsmodern.edu
                    </a>
                    <a href="tel:+1234567890" className="flex items-center hover:text-gold-300 transition-colors">
                        <Phone size={16} className="mr-2" /> +1 (234) 567-890
                    </a>
                </div>
                <div className="flex space-x-4">
                    <Link to="/admissions" className="hover:text-gold-300 transition-colors">Parent Portal</Link>
                    <span className="text-gray-400">|</span>
                    <Link to="/fee-payment" className="hover:text-gold-300 transition-colors text-gold-400 font-bold">Pay Fees</Link>
                    <span className="text-gray-400">|</span>
                    <Link to="/admissions" className="hover:text-gold-300 transition-colors">Student Login</Link>
                </div>
            </div>

            {/* Main Navbar */}
            <header
                className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-white py-4 md:py-6'
                    }`}
            >
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex justify-between items-center text-primary-900">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="w-12 h-12 bg-primary-800 text-white rounded-lg flex items-center justify-center font-serif font-bold text-2xl group-hover:bg-primary-900 transition-colors shadow-md">
                                D
                            </div>
                            <div className="flex flex-col">
                                <span className="font-serif font-bold text-xl md:text-2xl leading-none text-primary-900 tracking-tight">
                                    DPS Modern
                                </span>
                                <span className="text-xs md:text-sm font-medium text-gold-600 tracking-wider uppercase mt-1">
                                    Excellence in Education
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center space-x-1">
                            {navLinks.map((link) => (
                                <div
                                    key={link.name}
                                    className="relative group px-3 py-2"
                                    onMouseEnter={() => setActiveDropdown(link.name)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    <Link
                                        to={link.path}
                                        className={`flex items-center font-medium transition-colors ${location.pathname === link.path ? 'text-primary-600' : 'text-gray-700 hover:text-primary-800'
                                            }`}
                                    >
                                        {link.name}
                                        {link.dropdown && <ChevronDown size={14} className="ml-1 opacity-70 group-hover:rotate-180 transition-transform duration-200" />}
                                    </Link>

                                    {/* Dropdown Menu */}
                                    {link.dropdown && (
                                        <AnimatePresence>
                                            {activeDropdown === link.name && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                                                >
                                                    <div className="py-2">
                                                        {link.dropdown.map((item) => (
                                                            <Link
                                                                key={item.name}
                                                                to={item.path}
                                                                className="block px-5 py-3 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-800 transition-colors"
                                                            >
                                                                {item.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    )}
                                </div>
                            ))}
                        </nav>

                        {/* CTA Button & Mobile Menu Toggle */}
                        <div className="flex items-center space-x-4">
                            <Link to="/admissions" className="hidden lg:inline-flex btn-primary py-2.5 px-6 rounded-full text-sm">
                                Apply Now
                            </Link>
                            <button
                                className="lg:hidden text-primary-900 p-2 focus:outline-none"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                aria-label="Toggle menu"
                            >
                                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl absolute w-full left-0 top-full"
                        >
                            <div className="container mx-auto px-4 py-4 flex flex-col space-y-2 max-h-[80vh] overflow-y-auto">
                                {navLinks.map((link) => (
                                    <div key={link.name} className="flex flex-col">
                                        <Link
                                            to={link.path}
                                            className="px-4 py-3 text-base font-medium text-gray-800 hover:bg-primary-50 hover:text-primary-800 rounded-lg transition-colors flex justify-between items-center"
                                        >
                                            {link.name}
                                        </Link>
                                        {link.dropdown && (
                                            <div className="pl-6 border-l-2 border-primary-100 ml-6 mt-1 flex flex-col space-y-1">
                                                {link.dropdown.map((item) => (
                                                    <Link
                                                        key={item.name}
                                                        to={item.path}
                                                        className="px-4 py-2 text-sm text-gray-600 hover:text-primary-800 transition-colors"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                                <div className="pt-4 mt-2 border-t border-gray-100 pb-4">
                                    <Link to="/admissions" className="w-full btn-primary py-3 rounded-full text-center flex justify-center">
                                        Apply Now for 2026-27
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
        </>
    );
};

export default Navbar;
