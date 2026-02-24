import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { Trophy, Activity, Flag } from 'lucide-react';

const Sports: React.FC = () => {
    const sportsFacility = [
        {
            category: "Outdoor Field Sports",
            items: [
                { name: "Football Field", desc: "A full-sized FIFA standard synthetic turf field." },
                { name: "Cricket Ground", desc: "Professional pitch with practice nets and bowling machines." },
                { name: "Athletics Track", desc: "400-meter synthetic track for sprinting and long-distance events." }
            ],
            image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            category: "Court Sports",
            items: [
                { name: "Basketball Courts", desc: "Two outdoor and one indoor FIBA-compliant basketball courts." },
                { name: "Lawn Tennis", desc: "Three synthetic courts with floodlights for evening practice." },
                { name: "Volleyball", desc: "Dedicated sand and hard courts." }
            ],
            image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            category: "Indoor Complex",
            items: [
                { name: "Badminton", desc: "Four wooden sprung floor courts." },
                { name: "Table Tennis", desc: "Advanced arena with 10 professional tables." },
                { name: "Gymnastics & Yoga", desc: "Safely padded specialized arena for flexibility and core strength." }
            ],
            image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            category: "Aquatics",
            items: [
                { name: "Olympic Swimming Pool", desc: "50-meter 8-lane temperature-controlled pool." },
                { name: "Beginner's Pool", desc: "Shallow pool for primary students." },
                { name: "Diving Board", desc: "Professional diving setup under expert supervision." }
            ],
            image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
    ];

    return (
        <div className="pt-24 pb-20 w-full animate-fade-in relative min-h-screen">
            <div className="bg-primary-900 py-24 text-center relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center" />
                <div className="container relative z-10 mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-20 h-20 bg-gold-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-gold-400/20 text-primary-900"
                    >
                        <Trophy size={40} />
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6"
                    >
                        Sports & Athletics
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-primary-100 text-lg md:text-xl max-w-3xl mx-auto font-light"
                    >
                        Fostering physical strength, mental agility, and team spirit through world-class sports facilities.
                    </motion.p>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 mt-20 pb-20">
                <SectionHeading subtitle="Comprehensive Infrastructure" title="Our Sports Complexes" />

                <div className="space-y-24 mt-16 max-w-6xl mx-auto">
                    {sportsFacility.map((facility, index) => (
                        <div key={index} className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}>
                            <motion.div
                                initial={{ opacity: 0, x: index % 2 !== 0 ? 50 : -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7 }}
                                className="lg:w-1/2"
                            >
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                    <div className="absolute inset-0 bg-primary-900/10 z-10" />
                                    <img
                                        src={facility.image}
                                        alt={facility.category}
                                        className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-20">
                                        <div className="flex items-center text-gold-400">
                                            <Activity size={24} className="mr-3" />
                                            <h3 className="text-3xl font-serif font-bold text-white tracking-wide">{facility.category}</h3>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: index % 2 !== 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7 }}
                                className="lg:w-1/2"
                            >
                                <div className="space-y-6">
                                    {facility.items.map((item, iIndex) => (
                                        <div key={iIndex} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-gold-300 transition-colors hover:bg-white hover:shadow-lg">
                                            <h4 className="text-xl font-bold text-primary-900 mb-2 flex items-center">
                                                <Flag size={18} className="text-gold-500 mr-2" />
                                                {item.name}
                                            </h4>
                                            <p className="text-gray-600 font-light leading-relaxed pl-6">
                                                {item.desc}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Sports;
