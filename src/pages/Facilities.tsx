import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import { BookOpen, Microscope, Monitor, Dumbbell, Palette, Bus } from 'lucide-react';

const Facilities: React.FC = () => {
    return (
        <div className="pt-24 pb-20 w-full animate-fade-in relative">
            <div className="absolute top-40 right-0 w-96 h-96 bg-primary-50 rounded-l-[100px] -z-10 transform translate-x-1/2" />

            <div className="bg-primary-900 py-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3')] bg-cover bg-center" />
                <div className="container relative z-10 mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
                    >
                        Campus Facilities
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="h-1 w-20 bg-gold-400 mx-auto"
                    />
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 mt-16 pb-20">
                <SectionHeading subtitle="Infrastructure" title="Experience World-Class Infrastructure" />

                <p className="text-center text-gray-600 max-w-3xl mx-auto -mt-6 mb-16 text-lg font-light">
                    We provide an environment that supports comprehensive growth—incorporating sports, technology, and arts alongside academic pursuits in a safe and supportive campus.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <Card
                        title="Specialized Laboratories"
                        description="Explore our 10 state-of-the-art labs including Robotics, 3D Printing, Atal Tinkering, Sciences, and more."
                        image="https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        icon={<Microscope size={28} />}
                        link="/facilities/labs"
                    />
                    <Card
                        title="Sports Complex"
                        description="Indoor and outdoor facilities for football, basketball, swimming, tennis, and various athletic events."
                        image="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        icon={<Dumbbell size={28} />}
                        link="/facilities/sports"
                    />
                    <Card
                        title="Extracurricular Clubs"
                        description="Discover your passion in performing arts, robotics, debate, environment, or community service clubs."
                        image="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        icon={<Palette size={28} />}
                        link="/facilities/extracurricular"
                    />
                    <Card
                        title="Smart Classrooms"
                        description="Fully air-conditioned, ergonomically designed classrooms equipped with interactive flat panels and Wi-Fi."
                        image="https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        icon={<Monitor size={28} />}
                    />
                    <Card
                        title="Central Library"
                        description="A modern, digital-ready library housing over 20,000 volumes, e-books, journals, and reading spaces."
                        image="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        icon={<BookOpen size={28} />}
                    />
                    <Card
                        title="Transport Fleet"
                        description="A fleet of modern buses servicing all major routes, equipped with GPS tracking and CCTV cameras."
                        image="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        icon={<Bus size={28} />}
                    />
                </div>
            </div>
        </div>
    );
};

export default Facilities;
