import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { CheckCircle, FileText, Calendar, Send } from 'lucide-react';

const Admissions: React.FC = () => {
    const [formData, setFormData] = useState({
        parentName: '',
        email: '',
        phone: '',
        childName: '',
        grade: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        alert("Enquiry submitted successfully! Our admissions team will contact you soon.");
        setFormData({ parentName: '', email: '', phone: '', childName: '', grade: '', message: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="pt-24 pb-20 w-full animate-fade-in">
            <div className="bg-primary-900 py-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3')] bg-cover bg-center" />
                <div className="container relative z-10 mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
                    >
                        Admissions 2026-27
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="h-1 w-20 bg-gold-400 mx-auto"
                    />
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 mt-16">

                {/* Admission Process Steps */}
                <section className="mb-24">
                    <SectionHeading subtitle="How to Apply" title="Admission Process" />

                    <div className="relative mt-16">
                        {/* Connecting Line */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 z-0" />

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                            {[
                                { step: "01", title: "Online Enquiry", desc: "Fill out the online enquiry form below to register your interest.", icon: <FileText /> },
                                { step: "02", title: "Campus Tour", desc: "Visit our campus to experience our facilities and environment.", icon: <Calendar /> },
                                { step: "03", title: "Interaction", desc: "A brief interaction session with the child and parents.", icon: <Send /> },
                                { step: "04", title: "Enrollment", desc: "Submit required documents and complete the fee payment.", icon: <CheckCircle /> }
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.15 }}
                                    className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 text-center relative"
                                >
                                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gold-400 text-white font-bold rounded-full flex items-center justify-center border-4 border-white shadow-sm">
                                        {item.step}
                                    </div>
                                    <div className="w-12 h-12 text-primary-800 mx-auto mt-6 mb-4 flex items-center justify-center bg-primary-50 rounded-full">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-primary-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-500 text-sm">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Form and Eligibility */}
                <section className="mb-16">
                    <div className="flex flex-col lg:flex-row gap-12">

                        {/* Eligibility Criteria */}
                        <div className="lg:w-1/3">
                            <div className="bg-primary-50 p-8 rounded-3xl h-full border border-primary-100">
                                <h3 className="text-2xl font-serif font-bold text-primary-900 mb-6">Eligibility Criteria</h3>
                                <ul className="space-y-4">
                                    <li className="flex items-start">
                                        <CheckCircle size={20} className="text-gold-500 mr-3 shrink-0 mt-0.5" />
                                        <span className="text-gray-700"><strong>Pre-Nursery:</strong> 3+ years as of March 31st</span>
                                    </li>
                                    <li className="flex items-start">
                                        <CheckCircle size={20} className="text-gold-500 mr-3 shrink-0 mt-0.5" />
                                        <span className="text-gray-700"><strong>KG:</strong> 4+ years as of March 31st</span>
                                    </li>
                                    <li className="flex items-start">
                                        <CheckCircle size={20} className="text-gold-500 mr-3 shrink-0 mt-0.5" />
                                        <span className="text-gray-700"><strong>Grade 1 onwards:</strong> Based on previous academic records and transfer certificate</span>
                                    </li>
                                </ul>

                                <h3 className="text-xl font-serif font-bold text-primary-900 mt-10 mb-4">Documents Required</h3>
                                <ul className="space-y-3 text-sm text-gray-600">
                                    <li>• Birth Certificate</li>
                                    <li>• Recent passport size photographs</li>
                                    <li>• Transfer Certificate (Grade 2 onwards)</li>
                                    <li>• Previous year report cards</li>
                                    <li>• Address Proof</li>
                                </ul>
                            </div>
                        </div>

                        {/* Admission Form */}
                        <div className="lg:w-2/3">
                            <div className="glass p-8 md:p-10 rounded-3xl border border-gray-100 shadow-xl">
                                <h2 className="text-3xl font-serif font-bold text-primary-900 mb-2">Admission Enquiry</h2>
                                <p className="text-gray-500 mb-8">Fill the form below and our admissions counselor will get in touch with you shortly.</p>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Parent/Guardian Name *</label>
                                            <input
                                                type="text"
                                                name="parentName"
                                                required
                                                value={formData.parentName}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-white/50"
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
                                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-white/50"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-white/50"
                                                placeholder="+1 (234) 567-890"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Child's Name *</label>
                                            <input
                                                type="text"
                                                name="childName"
                                                required
                                                value={formData.childName}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-white/50"
                                                placeholder="Jane Doe"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Applying for Grade *</label>
                                            <select
                                                name="grade"
                                                required
                                                value={formData.grade}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-white/50"
                                            >
                                                <option value="">Select Grade</option>
                                                <option value="Pre-Nursery">Pre-Nursery</option>
                                                <option value="KG">KG</option>
                                                <option value="Grade 1">Grade 1</option>
                                                <option value="Grade 2-5">Grades 2-5</option>
                                                <option value="Grade 6-8">Grades 6-8</option>
                                                <option value="Grade 9-12">Grades 9-12</option>
                                            </select>
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Any Questions/Comments?</label>
                                            <textarea
                                                name="message"
                                                rows={4}
                                                value={formData.message}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors bg-white/50"
                                                placeholder="Tell us about any specific requirements..."
                                            ></textarea>
                                        </div>
                                    </div>

                                    <button type="submit" className="w-full btn-primary py-4 text-lg mt-4 group">
                                        Submit Enquiry <Send size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </form>
                            </div>
                        </div>

                    </div>
                </section>

            </div>
        </div>
    );
};

export default Admissions;
