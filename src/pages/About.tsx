import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { Target, Compass, Award, Heart, Users } from 'lucide-react';

const About: React.FC = () => {
    return (
        <div className="pt-24 pb-20 w-full animate-fade-in">
            {/* Page Header */}
            <div className="bg-primary-900 py-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3')] bg-cover bg-center" />
                <div className="container relative z-10 mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
                    >
                        About DPS Modern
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
                {/* Mission & Vision */}
                <section id="vision" className="mb-24 scroll-mt-32">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="glass p-10 rounded-2xl border-t-4 border-t-primary-800"
                        >
                            <div className="w-16 h-16 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center mb-6">
                                <Target size={32} />
                            </div>
                            <h2 className="text-3xl font-serif font-bold text-primary-900 mb-4">Our Mission</h2>
                            <p className="text-gray-600 leading-relaxed font-light text-lg">
                                To provide a transformative educational experience that nurtures intellectual curiosity, fosters emotional intelligence, and equips students with the skills required to navigate and lead in a dynamic global society. We are committed to an inclusive environment where every child's potential is recognized and celebrated.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="glass p-10 rounded-2xl border-t-4 border-t-gold-500"
                        >
                            <div className="w-16 h-16 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center mb-6">
                                <Compass size={32} />
                            </div>
                            <h2 className="text-3xl font-serif font-bold text-primary-900 mb-4">Our Vision</h2>
                            <p className="text-gray-600 leading-relaxed font-light text-lg">
                                To be a premier institution of learning recognized globally for excellence in education, character building, and holistic child development. We envision our graduates as compassionate, innovative, and responsible global citizens who contribute positively to the world.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Principal's Message */}
                <section id="principal" className="mb-24 scroll-mt-32 bg-slate-50 rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                    <div className="flex flex-col md:flex-row">
                        <div className="md:w-2/5 relative h-96 md:h-auto">
                            <img
                                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Principal"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </div>
                        <div className="md:w-3/5 p-10 md:p-16">
                            <SectionHeading subtitle="Leadership" title="Principal's Message" centered={false} />
                            <div className="prose prose-lg text-gray-600 font-light mb-8">
                                <p>
                                    "Welcome to DPS Modern School, a place where minds are ignited and futures are shaped. Education is not merely about accumulating facts; it is about preparing children for life itself."
                                </p>
                                <p>
                                    "Our approach blends the best of traditional values with modern pedagogical practices. We strive to create a safe, stimulating environment where students are encouraged to ask questions, think critically, and explore their passions. As educators, our greatest joy is witnessing the transformation of our students into confident, capable, and compassionate young adults."
                                </p>
                            </div>
                            <div>
                                <h4 className="font-bold text-xl text-primary-900">Dr. Sarah Jenkins</h4>
                                <p className="text-gold-600 font-medium">Principal, DPS Modern</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Core Values */}
                <section className="mb-24">
                    <SectionHeading subtitle="What We Stand For" title="Our Core Values" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                        {[
                            { icon: <Award />, title: "Excellence", desc: "Striving for the highest standards in all endeavors." },
                            { icon: <Heart />, title: "Integrity", desc: "Acting with honesty, fairness, and moral fortitude." },
                            { icon: <Users />, title: "Respect", desc: "Valuing diversity and treating others with dignity." },
                            { icon: <Target />, title: "Innovation", desc: "Embracing new ideas and creative problem-solving." }
                        ].map((val, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-8 rounded-2xl text-center border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                            >
                                <div className="w-16 h-16 rounded-full bg-slate-50 text-gold-500 mx-auto flex items-center justify-center mb-6">
                                    {val.icon}
                                </div>
                                <h3 className="text-xl font-bold font-serif text-primary-900 mb-3">{val.title}</h3>
                                <p className="text-gray-500 text-sm">{val.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
};

export default About;
