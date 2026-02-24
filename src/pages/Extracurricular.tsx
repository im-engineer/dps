import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { Music, Mic, Palette, Video, Code, Compass, Heart } from 'lucide-react';

const Extracurricular: React.FC = () => {
    const clubs = [
        {
            title: "Performing Arts",
            icon: <Music size={32} />,
            color: "bg-purple-100 text-purple-700 hover:bg-purple-600 hover:text-white border-purple-200",
            activities: ["Classical & Contemporary Dance", "Vocal Music (Indian & Western)", "Instrumental Music", "Theatre & Drama"]
        },
        {
            title: "Literary & Debate",
            icon: <Mic size={32} />,
            color: "bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white border-blue-200",
            activities: ["Model United Nations (MUN)", "Creative Writing", "Debating Society", "School Magazine Editorial"]
        },
        {
            title: "Visual Arts",
            icon: <Palette size={32} />,
            color: "bg-orange-100 text-orange-700 hover:bg-orange-600 hover:text-white border-orange-200",
            activities: ["Fine Arts & Painting", "Sculpture & Pottery", "Digital Design", "Origami & Craft"]
        },
        {
            title: "Media & Tech",
            icon: <Video size={32} />,
            color: "bg-indigo-100 text-indigo-700 hover:bg-indigo-600 hover:text-white border-indigo-200",
            activities: ["Photography Club", "Filmmaking", "Coding & Hackathon Club", "Cyber Security Awareness"]
        },
        {
            title: "Adventure & Nature",
            icon: <Compass size={32} />,
            color: "bg-green-100 text-green-700 hover:bg-green-600 hover:text-white border-green-200",
            activities: ["Eco Club", "Trekking & Camping", "Gardening", "Astronomy & Stargazing"]
        },
        {
            title: "Community Service",
            icon: <Heart size={32} />,
            color: "bg-rose-100 text-rose-700 hover:bg-rose-600 hover:text-white border-rose-200",
            activities: ["Rotary Interact Club", "Blood Donation Camps", "NGO Partnerships", "Adult Literacy Drives"]
        }
    ];

    return (
        <div className="pt-24 pb-20 w-full animate-fade-in relative min-h-screen">
            <div className="bg-primary-900 py-24 text-center relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center" />
                <div className="container relative z-10 mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6"
                    >
                        Co-Curricular Activities
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-primary-100 text-lg md:text-xl max-w-3xl mx-auto font-light"
                    >
                        Discovering passions, building character, and developing holistic life skills beyond the classroom.
                    </motion.p>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 mt-20 pb-20">
                <SectionHeading subtitle="Beyond Academics" title="Clubs & Societies" />

                <p className="text-center text-gray-600 max-w-3xl mx-auto -mt-6 mb-16 text-lg font-light leading-relaxed">
                    Our diverse range of clubs ensures every student finds an avenue to express their creativity,
                    debate global issues, and contribute to society.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {clubs.map((club, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`group rounded-2xl p-8 border transition-all duration-300 cursor-default shadow-sm hover:shadow-xl ${club.color.split(' ')[0]} ${club.color.split(' ').find(c => c.startsWith('border-'))} hover:-translate-y-2`}
                        >
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 bg-white ${club.color.split(' ')[1]} group-hover:bg-transparent group-hover:text-white`}>
                                {club.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-6 text-gray-900 group-hover:text-white transition-colors duration-300">
                                {club.title}
                            </h3>
                            <ul className="space-y-3">
                                {club.activities.map((activity, aIndex) => (
                                    <li key={aIndex} className="flex items-start text-gray-700 group-hover:text-white/90 transition-colors duration-300 font-medium">
                                        <Code size={16} className="mr-2 mt-1 opacity-50 flex-shrink-0" />
                                        {activity}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Extracurricular;
