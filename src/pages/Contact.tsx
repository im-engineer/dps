import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Message sent successfully! We will get back to you shortly.");
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="pt-24 pb-0 w-full animate-fade-in relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-40 -left-40 w-96 h-96 bg-primary-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 -z-10" />

            <div className="container mx-auto px-4 md:px-8 mb-20">
                <SectionHeading subtitle="Get in touch" title="Contact Us" />
                <p className="text-center text-gray-600 max-w-2xl mx-auto -mt-6 mb-16 font-light">
                    Whether you have a question about admissions, curriculum, or anything else, our team is ready to answer all your questions.
                </p>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-8">

                    {/* Contact Details */}
                    <div className="lg:w-1/3 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass p-8 rounded-2xl border-t-4 border-t-primary-800"
                        >
                            <h3 className="text-2xl font-serif font-bold text-primary-900 mb-8 border-b border-gray-100 pb-4">Reach Out</h3>
                            <ul className="space-y-6">
                                <li className="flex items-start">
                                    <div className="w-12 h-12 bg-primary-50 text-primary-800 rounded-full flex items-center justify-center shrink-0 mr-4">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 mb-1">Campus Address</h4>
                                        <p className="text-sm font-light text-gray-600 leading-relaxed">
                                            123 Education Boulevard, Sector 45<br />Knowledge City, State 12345
                                        </p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-12 h-12 bg-primary-50 text-primary-800 rounded-full flex items-center justify-center shrink-0 mr-4">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 mb-1">Phone Numbers</h4>
                                        <p className="text-sm font-light text-gray-600">
                                            +1 (234) 567-890<br />+1 (234) 567-891
                                        </p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-12 h-12 bg-primary-50 text-primary-800 rounded-full flex items-center justify-center shrink-0 mr-4">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 mb-1">Email</h4>
                                        <p className="text-sm font-light text-gray-600">
                                            info@dpsmodern.edu<br />admissions@dpsmodern.edu
                                        </p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-12 h-12 bg-primary-50 text-primary-800 rounded-full flex items-center justify-center shrink-0 mr-4">
                                        <Clock size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 mb-1">Office Hours</h4>
                                        <p className="text-sm font-light text-gray-600 leading-relaxed">
                                            Mon - Fri: 8:00 AM - 4:00 PM<br />Sat: 9:00 AM - 1:00 PM
                                        </p>
                                    </div>
                                </li>
                            </ul>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:w-2/3">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 md:p-12 rounded-2xl border border-gray-100 shadow-xl h-full"
                        >
                            <h3 className="text-2xl font-serif font-bold text-primary-900 mb-8 border-b border-gray-100 pb-4">Send us a Message</h3>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-slate-50"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-slate-50"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                                    <input
                                        type="text"
                                        name="subject"
                                        required
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-slate-50"
                                        placeholder="How can we help you?"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                                    <textarea
                                        name="message"
                                        required
                                        rows={5}
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-slate-50"
                                        placeholder="Please type your message here..."
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn-primary py-4 px-8 text-lg w-full group">
                                    Send Message <Send size={20} className="inline ml-2 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Map using iframe placeholder */}
            <div className="w-full h-[400px] bg-slate-200">
                <iframe
                    title="Google Map Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.9567!2d77.3!3d28.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzAwLjAiTiA3N8KwMTgnMDAuMCJF!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus"
                    className="w-full h-full border-0"
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        </div>
    );
};

export default Contact;
