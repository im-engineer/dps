import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, ArrowRight, Heart } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-primary-900 text-white pt-16 pb-8 border-t-4 border-gold-500">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">

                    {/* About Section */}
                    <div className="col-span-1 lg:col-span-1 border-r-0 lg:border-r lg:border-primary-800 pr-0 lg:pr-8">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-10 h-10 bg-white text-primary-900 rounded flex items-center justify-center font-serif font-bold text-xl">
                                D
                            </div>
                            <div className="flex flex-col">
                                <span className="font-serif font-bold text-xl leading-none tracking-tight">
                                    DPS Modern
                                </span>
                            </div>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed mb-6 font-light">
                            Fostering excellence in education through modern pedagogy, holistic development, and a commitment to nurturing future global leaders.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-9 h-9 rounded-full bg-primary-800 flex items-center justify-center hover:bg-gold-500 hover:text-primary-900 transition-all duration-300"><Facebook size={18} /></a>
                            <a href="#" className="w-9 h-9 rounded-full bg-primary-800 flex items-center justify-center hover:bg-gold-500 hover:text-primary-900 transition-all duration-300"><Twitter size={18} /></a>
                            <a href="#" className="w-9 h-9 rounded-full bg-primary-800 flex items-center justify-center hover:bg-gold-500 hover:text-primary-900 transition-all duration-300"><Instagram size={18} /></a>
                            <a href="#" className="w-9 h-9 rounded-full bg-primary-800 flex items-center justify-center hover:bg-gold-500 hover:text-primary-900 transition-all duration-300"><Linkedin size={18} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-span-1">
                        <h3 className="text-lg font-bold font-serif mb-6 text-white pb-2 border-b border-primary-800 inline-block">Quick Links</h3>
                        <ul className="space-y-3">
                            {[
                                { name: 'About Us', path: '/about' },
                                { name: 'Admissions 2026-27', path: '/admissions' },
                                { name: 'Academic Curriculum', path: '/academics' },
                                { name: 'School Facilities', path: '/facilities' },
                                { name: 'Careers & Jobs', path: '/jobs' },
                                { name: 'Fee Payment', path: '/fee-payment' }
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-gray-300 hover:text-gold-400 text-sm flex items-center transition-colors">
                                        <ArrowRight size={14} className="mr-2 opacity-50" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="col-span-1">
                        <h3 className="text-lg font-bold font-serif mb-6 text-white pb-2 border-b border-primary-800 inline-block">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start text-gray-300 text-sm space-x-3">
                                <MapPin size={18} className="text-gold-500 flex-shrink-0 mt-0.5" />
                                <span className="leading-relaxed">123 Education Boulevard, Sector 45<br />Knowledge City, State 12345</span>
                            </li>
                            <li className="flex items-center text-gray-300 text-sm space-x-3">
                                <Phone size={18} className="text-gold-500 flex-shrink-0" />
                                <span>+1 (234) 567-890, +1 (234) 567-891</span>
                            </li>
                            <li className="flex items-center text-gray-300 text-sm space-x-3">
                                <Mail size={18} className="text-gold-500 flex-shrink-0" />
                                <a href="mailto:info@dpsmodern.edu" className="hover:text-white transition-colors">info@dpsmodern.edu</a>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="col-span-1">
                        <h3 className="text-lg font-bold font-serif mb-6 text-white pb-2 border-b border-primary-800 inline-block">Newsletter</h3>
                        <p className="text-gray-300 text-sm mb-4">Subscribe to our monthly newsletter for school updates and events.</p>
                        <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-primary-800/50 border border-primary-700 text-white px-4 py-2.5 rounded focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all text-sm placeholder-gray-400"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-gold-500 hover:bg-gold-400 text-primary-900 font-medium px-4 py-2.5 rounded transition-colors text-sm"
                            >
                                Subscribe Now
                            </button>
                        </form>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-primary-800 flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 text-sm text-gray-400">
                    <div className="flex flex-col space-y-4 md:items-start items-center w-full md:w-auto">
                        <p className="text-xs md:text-sm">&copy; {new Date().getFullYear()} DPS Modern School. All rights reserved.</p>

                        {/* Developer Credit Banner */}
                        <div className="flex flex-wrap justify-center items-center gap-2 text-base md:text-lg text-gray-200 bg-primary-800/50 px-4 py-2.5 rounded-full border border-primary-700/50 shadow-md">
                            <span className="flex items-center">
                                Developed with <Heart size={20} className="inline text-red-500 mx-1.5 fill-current animate-pulse" /> by
                            </span>
                            <div className="flex items-center gap-3 pl-2 md:border-l border-primary-600">
                                <img
                                    src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                                    alt="Er. Siddhant Singh"
                                    className="w-10 h-10 rounded-full border-2 border-gold-400 object-cover shadow-sm"
                                />
                                <span className="text-gold-400 font-bold tracking-wide">Er. Siddhant Singh</span>
                            </div>
                        </div>

                    </div>
                    <div className="flex space-x-6 text-xs md:text-sm">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
