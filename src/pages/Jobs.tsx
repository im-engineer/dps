import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { Briefcase, MapPin, Clock, ArrowRight } from 'lucide-react';

const Jobs: React.FC = () => {
    const jobOpenings = [
        {
            title: "Senior PGT Physics",
            department: "Science Department",
            type: "Full-Time",
            location: "Main Campus",
            experience: "5+ Years",
            description: "Seeking an experienced and passionate Physics teacher to lead our senior secondary classes. The candidate should be adept at practical demonstrations and preparing students for competitive exams."
        },
        {
            title: "Computer Science Teacher",
            department: "IT Department",
            type: "Full-Time",
            location: "Main Campus",
            experience: "3+ Years",
            description: "Looking for an innovative educator to teach programming, web development, and basic robotics to middle and high school students."
        },
        {
            title: "Lab Assistant - Atal Tinkering Lab",
            department: "Innovation Labs",
            type: "Full-Time",
            location: "Main Campus",
            experience: "1-3 Years",
            description: "Responsible for managing the ATL lab, assisting students with 3D printers, electronics, and robotics projects."
        },
        {
            title: "Sports Coach - Basketball",
            department: "Physical Education",
            type: "Part-Time",
            location: "Sports Complex",
            experience: "3+ Years",
            description: "Experienced coach to train the school basketball team, organize internal tournaments, and promote physical fitness."
        },
        {
            title: "Administrative Officer",
            department: "Administration",
            type: "Full-Time",
            location: "Main Office",
            experience: "4+ Years",
            description: "Handling day-to-day administrative tasks, parent coordination, and maintaining school records efficiently."
        }
    ];

    return (
        <div className="pt-24 pb-20 w-full animate-fade-in relative block">
            {/* Header Section */}
            <div className="bg-primary-900 py-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center" />
                <div className="container relative z-10 mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
                    >
                        Careers at DPS Modern
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-primary-100 text-lg max-w-2xl mx-auto"
                    >
                        Join our team of passionate educators and professionals dedicated to shaping the future.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="h-1 w-20 bg-gold-400 mx-auto mt-6"
                    />
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 mt-16 pb-20">
                <SectionHeading subtitle="Current Openings" title="Explore Opportunities" />

                <div className="max-w-4xl mx-auto space-y-6 mt-12">
                    {jobOpenings.map((job, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-md p-6 md:p-8 border border-gray-100 hover:border-gold-300 transition-colors group"
                        >
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-primary-900 mb-2 group-hover:text-primary-700 transition-colors">{job.title}</h3>
                                    <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-gray-500">
                                        <span className="flex items-center text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                                            <Briefcase size={16} className="mr-2" /> {job.department}
                                        </span>
                                        <span className="flex items-center">
                                            <Clock size={16} className="mr-1.5" /> {job.type}
                                        </span>
                                        <span className="flex items-center">
                                            <MapPin size={16} className="mr-1.5" /> {job.location}
                                        </span>
                                        <span className="text-gray-400">|</span>
                                        <span>Exp: {job.experience}</span>
                                    </div>
                                </div>
                                <div className="mt-6 md:mt-0 flex-shrink-0">
                                    <button className="btn-outline flex items-center shadow-sm hover:shadow group/btn">
                                        Apply Now
                                        <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                            <p className="text-gray-600 font-light mt-4 leading-relaxed">
                                {job.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* General Application Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 max-w-4xl mx-auto bg-primary-50 rounded-2xl p-8 md:p-12 text-center border border-primary-100"
                >
                    <h3 className="text-3xl font-serif font-bold text-primary-900 mb-4">Don't see a fit?</h3>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-lg">
                        We are always on the lookout for talented individuals. Send us your resume and we will contact you when a suitable position opens up.
                    </p>
                    <button className="btn-primary py-3 px-8 text-lg">
                        Submit General Application
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default Jobs;
