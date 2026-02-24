import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Trophy, GraduationCap, Microscope, Palette, ArrowRight, Star, Shield, Heart } from 'lucide-react';

import HeroSlider from '../components/ui/HeroSlider';
import SectionHeading from '../components/ui/SectionHeading';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import Card from '../components/ui/Card';

const Home: React.FC = () => {
    return (
        <div className="w-full">
            {/* Hero Section */}
            <HeroSlider />

            {/* About Section */}
            <section className="py-20 md:py-28 bg-white relative overflow-hidden">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 rounded-l-[100px] -z-10 transform translate-x-1/2" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />

                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7 }}
                            className="lg:w-1/2"
                        >
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                    alt="Students studying"
                                    className="rounded-2xl shadow-2xl relative z-10 w-full"
                                />
                                <div className="absolute -bottom-6 -right-6 w-full h-full bg-gold-400 rounded-2xl -z-10" />
                                <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary-100 rounded-full -z-10" />

                                {/* Floating Experience Badge */}
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5, duration: 0.5 }}
                                    className="absolute -bottom-10 left-10 bg-white p-6 rounded-xl shadow-xl glass z-20 border border-t-gold-400 border-t-4"
                                >
                                    <div className="flex items-center space-x-4">
                                        <div className="text-4xl font-bold text-primary-800">25+</div>
                                        <div className="text-sm font-medium text-gray-600 leading-tight">Years of<br />Excellence</div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7 }}
                            className="lg:w-1/2 lg:pl-8"
                        >
                            <SectionHeading subtitle="About Our School" title="Welcome to DPS Modern School" centered={false} />

                            <p className="text-gray-600 mb-6 text-lg font-light leading-relaxed">
                                Since our inception, DPS Modern has been committed to providing a nurturing environment that fosters academic excellence, character development, and holistic growth. We believe in empowering our students with the skills, knowledge, and values necessary to thrive in a rapidly changing world.
                            </p>
                            <p className="text-gray-600 mb-10 text-lg font-light leading-relaxed">
                                Our innovative curriculum, state-of-the-art facilities, and dedicated faculty ensure that every child receives personalized attention to uncover their unique potential and talents.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                                <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-50 border border-slate-100 transition-colors hover:border-gold-300">
                                    <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center flex-shrink-0">
                                        <BookOpen size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary-900 mb-1">Modern Curriculum</h4>
                                        <p className="text-sm text-gray-500 font-light">Integrating technology and practical learning.</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-50 border border-slate-100 transition-colors hover:border-gold-300">
                                    <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center flex-shrink-0">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary-900 mb-1">Expert Faculty</h4>
                                        <p className="text-sm text-gray-500 font-light">Highly qualified and experienced educators.</p>
                                    </div>
                                </div>
                            </div>

                            <Link to="/about" className="btn-primary">
                                Read Our Story
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-20 bg-slate-50 relative">
                <div className="container mx-auto px-4 md:px-8">
                    <SectionHeading subtitle="Our Advantages" title="Why Choose DPS Modern?" />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all border border-gray-100 hover:-translate-y-2 group"
                        >
                            <div className="w-16 h-16 bg-gold-50 text-gold-600 rounded-2xl flex items-center justify-center mb-6 border border-gold-100 group-hover:bg-gold-500 group-hover:text-white transition-colors">
                                <Star size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-primary-900 mb-4">Holistic Development</h3>
                            <p className="text-gray-600 font-light leading-relaxed">
                                We focus on the overall physical, intellectual, emotional, and social development of your child through a balanced blend of academics, sports, and co-curricular activities.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all border border-gray-100 hover:-translate-y-2 group"
                        >
                            <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mb-6 border border-primary-100 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                                <Shield size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-primary-900 mb-4">Safe & Secure Campus</h3>
                            <p className="text-gray-600 font-light leading-relaxed">
                                With 24/7 CCTV surveillance, biometric access, GPS-enabled transport, and trained security personnel, we ensure the highest safety standards for every student.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all border border-gray-100 hover:-translate-y-2 group"
                        >
                            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-6 border border-red-100 group-hover:bg-red-500 group-hover:text-white transition-colors">
                                <Heart size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-primary-900 mb-4">Value-Based Education</h3>
                            <p className="text-gray-600 font-light leading-relaxed">
                                Beyond textbooks, we instill core human values, empathy, leadership, and resilience, preparing students to be responsible global citizens.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats/Achievements Section */}
            <section className="py-20 bg-primary-900 relative">
                {/* Subtle pattern overlay */}
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
                        {[
                            { label: 'Students Enrolled', value: 2500, suffix: '+', icon: <Users size={32} /> },
                            { label: 'Expert Teachers', value: 150, suffix: '+', icon: <GraduationCap size={32} /> },
                            { label: 'National Awards', value: 45, suffix: '', icon: <Trophy size={32} /> },
                            { label: 'Success Rate', value: 100, suffix: '%', icon: <Microscope size={32} /> },
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="flex flex-col items-center"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-gold-400 mb-6 backdrop-blur-sm">
                                    {stat.icon}
                                </div>
                                <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-serif">
                                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                                </div>
                                <div className="text-gray-300 font-medium tracking-wide uppercase text-sm">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Academics Preview */}
            <section className="py-24 bg-slate-50 relative">
                <div className="container mx-auto px-4 md:px-8">
                    <SectionHeading subtitle="Our Academic Programs" title="Excellence in Education" />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 mt-16">
                        <Card
                            title="Pre-Primary (Pre-Nursery to KG)"
                            description="A play-based foundational approach focusing on cognitive, physical, and social development in a safe, vibrant environment."
                            image="https://images.unsplash.com/photo-1587691592099-24045742c181?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            link="/academics"
                            delay={0.1}
                        />
                        <Card
                            title="Primary School (Classes I to V)"
                            description="Building strong fundamentals through experiential learning, interactive classrooms, and a comprehensive curriculum."
                            image="https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            link="/academics"
                            delay={0.2}
                        />
                        <Card
                            title="Senior School (Classes VI to XII)"
                            description="Rigorous academic preparation, career counseling, and advanced facilities to prepare students for higher education."
                            image="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            link="/academics"
                            delay={0.3}
                        />
                    </div>

                    <div className="mt-16 text-center">
                        <Link to="/academics" className="btn-outline">
                            View Full Academic Structure
                        </Link>
                    </div>
                </div>
            </section>

            {/* Facilities Preview */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                        <div className="md:w-2/3">
                            <SectionHeading subtitle="Campus Life" title="World-Class Facilities" centered={false} />
                        </div>
                        <div className="md:w-1/3 flex justify-start md:justify-end pb-12">
                            <Link to="/facilities" className="group flex items-center text-primary-800 font-bold hover:text-gold-600 transition-colors">
                                Explore All Facilities
                                <span className="w-10 h-10 ml-3 rounded-full bg-primary-50 flex items-center justify-center group-hover:bg-gold-50 transition-colors">
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: 'Smart Classrooms', icon: <BookOpen />, image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
                            { title: 'Advanced Labs', icon: <Microscope />, image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
                            { title: 'Sports Complex', icon: <Trophy />, image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
                            { title: 'Art & Culture', icon: <Palette />, image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
                        ].map((facility, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg"
                            >
                                <img
                                    src={facility.image}
                                    alt={facility.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                    <div className="w-12 h-12 rounded-full bg-gold-400 text-primary-900 flex items-center justify-center mb-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                        {facility.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{facility.title}</h3>
                                    <div className="h-1 w-10 bg-gold-400 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden bg-primary-800">
                <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3')] bg-cover bg-center" />
                <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-4xl">
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif font-bold text-white mb-6"
                    >
                        Ready to shape your child's future?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-primary-100 mb-10 font-light"
                    >
                        Admissions for the upcoming academic session 2026-27 are now open. Secure your child's place in our community of learners.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
                    >
                        <Link to="/admissions" className="btn-gold py-4 px-10 text-lg shadow-xl shadow-gold-500/20 w-full sm:w-auto">
                            Apply Now Form
                        </Link>
                        <Link to="/contact" className="bg-transparent hover:bg-white/10 text-white border-2 border-white py-4 px-10 rounded-md font-medium transition-colors w-full sm:w-auto text-lg">
                            Contact Admissions
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
