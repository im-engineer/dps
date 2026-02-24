import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { Filter } from 'lucide-react';

const categories = ['All', 'Campus', 'Events', 'Sports', 'Academics'];

const images = [
    { id: 1, category: 'Campus', url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Main Building' },
    { id: 2, category: 'Academics', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Interactive Classrooms' },
    { id: 3, category: 'Academics', url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Science Laboratory' },
    { id: 4, category: 'Sports', url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Athletics Track' },
    { id: 5, category: 'Events', url: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Annual Day Celebration' },
    { id: 6, category: 'Campus', url: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Central Library' },
    { id: 7, category: 'Events', url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Guest Lecture' },
    { id: 8, category: 'Sports', url: 'https://images.unsplash.com/photo-1518659103217-101f3014a5cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Indoor Sports Complex' },
    { id: 9, category: 'Academics', url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Collaborative Learning' },
];

const Gallery: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedImg, setSelectedImg] = useState<string | null>(null);

    const filteredImages = activeCategory === 'All'
        ? images
        : images.filter(img => img.category === activeCategory);

    return (
        <div className="pt-24 pb-20 w-full animate-fade-in">
            <div className="bg-primary-900 py-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3')] bg-cover bg-center" />
                <div className="container relative z-10 mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
                    >
                        Photo Gallery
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
                <SectionHeading subtitle="Visual Tour" title="Life at DPS Modern" />

                {/* Filter Navigation */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
                    <Filter size={20} className="text-gray-400 mr-2" />
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat
                                    ? 'bg-primary-800 text-white shadow-md'
                                    : 'bg-white text-gray-600 hover:bg-slate-100 hover:text-primary-800 border border-gray-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 relative min-h-[500px]">
                    <AnimatePresence>
                        {filteredImages.map((img) => (
                            <motion.div
                                layout
                                key={img.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.4 }}
                                className="group relative h-72 rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl border border-gray-100"
                                onClick={() => setSelectedImg(img.url)}
                            >
                                <img
                                    src={img.url}
                                    alt={img.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-primary-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="text-white text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <h3 className="text-xl font-bold font-serif px-4">{img.title}</h3>
                                        <span className="text-sm text-gold-300 uppercase tracking-widest mt-2 block">{img.category}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Lightbox / Modal */}
                <AnimatePresence>
                    {selectedImg && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
                            onClick={() => setSelectedImg(null)}
                        >
                            <button
                                className="absolute top-6 right-6 md:top-10 md:right-10 text-white hover:text-gold-400 font-bold text-xl p-4 bg-black/50 rounded-full"
                                onClick={() => setSelectedImg(null)}
                            >
                                ✕
                            </button>
                            <motion.img
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                src={selectedImg}
                                alt="Enlarged gallery view"
                                className="max-w-full max-h-full rounded-lg shadow-2xl"
                                onClick={(e) => e.stopPropagation()}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Gallery;
