import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { Microscope, Beaker, Cpu, Globe, Brain, Database, Box, Workflow, Calculator, Zap } from 'lucide-react';

const Labs: React.FC = () => {
    const labs = [
        {
            title: "Chemistry Lab",
            description: "Equipped with modern fume hoods, precision balances, and comprehensive reagents for safe and advanced chemical analysis.",
            icon: <Beaker size={28} />,
            image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Physics Lab",
            description: "Featuring advanced optical, electrical, and mechanical apparatus allowing students to practically verify theoretical concepts.",
            icon: <Zap size={28} />,
            image: "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Biology Lab",
            description: "Housing high-resolution microscopes, botanical specimens, and anatomical models for in-depth life sciences study.",
            icon: <Microscope size={28} />,
            image: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Computer Science Lab",
            description: "Two dedicated labs with latest workstations, high-speed internet, and software development environments.",
            icon: <Database size={28} />,
            image: "https://images.unsplash.com/photo-1571260899304-425070110588?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Robotics Lab",
            description: "A futuristic space where students design, build, and program autonomous robots using advanced kits.",
            icon: <Cpu size={28} />,
            image: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Atal Tinkering Lab",
            description: "A workspace fostering innovation, equipped with DIY electronics, microcontrollers, and IoT devices.",
            icon: <Workflow size={28} />,
            image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "3D Printing Lab",
            description: "Transforming digital designs into physical models using industrial-grade 3D printers and CAD software.",
            icon: <Box size={28} />,
            image: "https://images.unsplash.com/photo-1622668516087-7e6cb971ca2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Maths Lab",
            description: "Exploring mathematical concepts through puzzles, geometric models, and interactive software visualization.",
            icon: <Calculator size={28} />,
            image: "https://images.unsplash.com/photo-1632516643720-e7f5d7d6eca9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "Environmental Science (EVS) Lab",
            description: "Dedicated to the study of ecology, renewable energy modeling, and sustainability practices.",
            icon: <Globe size={28} />,
            image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "General Science Lab",
            description: "A foundational lab for junior school students to spark their early interest in experimental science.",
            icon: <Brain size={28} />,
            image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
    ];

    return (
        <div className="pt-24 pb-20 w-full animate-fade-in relative min-h-screen">
            {/* Background embellishments */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 rounded-l-[100px] -z-10 transform translate-x-1/2" />

            <div className="bg-primary-900 py-24 text-center relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center" />
                <div className="container relative z-10 mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6"
                    >
                        Innovation & Science Labs
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-primary-100 text-lg md:text-xl max-w-3xl mx-auto font-light"
                    >
                        Experience true experiential learning through our 10 state-of-the-art specialized laboratories.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="h-1 w-20 bg-gold-400 mx-auto mt-8"
                    />
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 mt-20 pb-20">
                <SectionHeading subtitle="Infrastructure" title="Our Specialized Labs" />

                <p className="text-center text-gray-600 max-w-4xl mx-auto -mt-6 mb-16 text-lg font-light leading-relaxed">
                    At DPS Modern, we believe that theoretical knowledge must be backed by practical application.
                    Our comprehensive network of laboratories provides students with the tools to innovate, research, and discover.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {labs.map((lab, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
                        >
                            <div className="h-40 overflow-hidden relative">
                                <img
                                    src={lab.image}
                                    alt={lab.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                <div className="absolute bottom-4 left-4 text-white p-2 bg-white/20 backdrop-blur-md rounded-lg">
                                    {lab.icon}
                                </div>
                            </div>
                            <div className="p-5 flex-grow flex flex-col">
                                <h3 className="text-lg font-bold text-primary-900 mb-2">{lab.title}</h3>
                                <p className="text-gray-600 text-sm font-light flex-grow leading-relaxed">
                                    {lab.description}
                                </p>
                            </div>
                            <div className="h-1 w-0 bg-gold-400 transition-all duration-300 group-hover:w-full" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Labs;
