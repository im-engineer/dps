import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { BookOpen, Monitor, Globe, Award, Palette, Music, Dna } from 'lucide-react';

const Academics: React.FC = () => {
    return (
        <div className="pt-24 pb-20 w-full animate-fade-in">
            {/* Page Header */}
            <div className="bg-primary-900 py-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3')] bg-cover bg-center" />
                <div className="container relative z-10 mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
                    >
                        Academics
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
                {/* Curriculum Structure */}
                <section id="curriculum" className="mb-24 scroll-mt-32">
                    <SectionHeading subtitle="Educational Framework" title="Our Curriculum Structure" />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                        {[
                            {
                                stage: "Primary Years",
                                grades: "Grades I - V",
                                desc: "Focuses on building foundational literacy, numeracy, and social skills through inquiry-based learning and interactive activities. Core subjects include English, Mathematics, Environmental Science, and a Second Language.",
                                color: "bg-blue-50"
                            },
                            {
                                stage: "Middle Years",
                                grades: "Grades VI - VIII",
                                desc: "Transitioning to more specialized subject areas. Students explore Sciences, Social Sciences, Mathematics, and Languages in greater depth. Emphasis is placed on critical thinking, research skills, and collaborative projects.",
                                color: "bg-amber-50"
                            },
                            {
                                stage: "Senior Years",
                                grades: "Grades IX - XII",
                                desc: "Rigorous preparation for board examinations and higher education. Offers diverse streams (Science, Commerce, Humanities) allowing students to specialize based on their career aspirations and aptitudes.",
                                color: "bg-emerald-50"
                            }
                        ].map((curriculum, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className={`p-8 rounded-2xl border border-gray-100 shadow-sm ${curriculum.color} relative overflow-hidden`}
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-white/40 rounded-bl-full -mr-4 -mt-4 z-0" />
                                <div className="relative z-10">
                                    <span className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2 block">{curriculum.grades}</span>
                                    <h3 className="text-2xl font-bold font-serif text-primary-900 mb-4">{curriculum.stage}</h3>
                                    <p className="text-gray-700 font-light leading-relaxed">
                                        {curriculum.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Departments */}
                <section id="departments" className="mb-24 scroll-mt-32 bg-slate-50 py-16 px-4 md:px-12 rounded-3xl">
                    <SectionHeading subtitle="Fields of Study" title="Our Departments" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
                        {[
                            { name: 'Sciences', icon: <Dna /> },
                            { name: 'Mathematics', icon: <Monitor /> },
                            { name: 'Humanities', icon: <Globe /> },
                            { name: 'Languages', icon: <BookOpen /> },
                            { name: 'Arts & Design', icon: <Palette /> },
                            { name: 'Performing Arts', icon: <Music /> },
                        ].map((dept, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ scale: 1.05 }}
                                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4 cursor-pointer"
                            >
                                <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center">
                                    {dept.icon}
                                </div>
                                <h4 className="font-bold text-gray-800 text-lg">{dept.name}</h4>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Assessment System */}
                <section id="examination" className="mb-16 scroll-mt-32">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="md:w-1/2 order-2 md:order-1">
                            <SectionHeading subtitle="Evaluation" title="Assessment System" centered={false} />
                            <div className="space-y-6 text-gray-600 font-light text-lg">
                                <p>
                                    At DPS Modern, we believe assessment should be a continuous guide for learning, not just a final judgment. Our evaluation system is designed to be comprehensive and stress-free.
                                </p>
                                <div className="flex items-start space-x-4 mt-6">
                                    <div className="mt-1 text-gold-500"><Award /></div>
                                    <div>
                                        <h4 className="font-bold text-primary-900">Formative Assessments</h4>
                                        <p className="text-sm mt-1">Regular quizzes, projects, and class participation to monitor ongoing progress without exam pressure.</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4 mt-4">
                                    <div className="mt-1 text-gold-500"><BookOpen /></div>
                                    <div>
                                        <h4 className="font-bold text-primary-900">Summative Assessments</h4>
                                        <p className="text-sm mt-1">End-of-term examinations designed to test conceptual understanding rather than rote memorization.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2 order-1 md:order-2">
                            <img
                                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Students taking exam"
                                className="rounded-2xl shadow-xl w-full"
                            />
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default Academics;
