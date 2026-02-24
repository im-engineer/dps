import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
        title: 'Excellence in Education',
        subtitle: 'Empowering students to achieve their highest potential',
        cta1: { text: 'Admissions Open', link: '/admissions' },
        cta2: { text: 'Discover More', link: '/about' }
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
        title: 'World-Class Facilities',
        subtitle: 'State-of-the-art infrastructure for holistic development',
        cta1: { text: 'Explore Campus', link: '/facilities' },
        cta2: { text: 'View Gallery', link: '/gallery' }
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
        title: 'Nurturing Future Leaders',
        subtitle: 'A community dedicated to academic and personal growth',
        cta1: { text: 'Our Academics', link: '/academics' },
        cta2: { text: 'Contact Us', link: '/contact' }
    }
];

const HeroSlider: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    return (
        <div className="relative h-[80vh] md:h-[90vh] w-full overflow-hidden flex items-center justify-center bg-gray-900">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2 }}
                    className="absolute inset-0"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
                    />
                    {/* Enhanced Overlay for better readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 via-primary-900/60 to-transparent" />
                    <div className="absolute inset-0 bg-black/20" />
                </motion.div>
            </AnimatePresence>

            <div className="container relative z-10 mx-auto px-4 md:px-12 w-full mt-16 md:mt-0">
                <div className="max-w-3xl">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentSlide}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-4 drop-shadow-lg">
                                {slides[currentSlide].title}
                            </h1>
                            <p className="text-lg md:text-xl lg:text-2xl text-gray-200 mb-10 max-w-2xl font-light drop-shadow-md">
                                {slides[currentSlide].subtitle}
                            </p>
                            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                                <Link to={slides[currentSlide].cta1.link} className="btn-gold py-3.5 px-8 text-lg font-semibold w-full sm:w-auto text-center">
                                    {slides[currentSlide].cta1.text}
                                </Link>
                                <Link to={slides[currentSlide].cta2.link} className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold py-3.5 px-8 rounded-md transition-all duration-300 w-full sm:w-auto text-center shadow-lg hover:shadow-xl">
                                    {slides[currentSlide].cta2.text}
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={prevSlide}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/20 hover:bg-black/50 backdrop-blur-sm text-white flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
            >
                <ChevronLeft size={28} />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/20 hover:bg-black/50 backdrop-blur-sm text-white flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
            >
                <ChevronRight size={28} />
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-gold-400 w-8' : 'bg-white/50 hover:bg-white/80'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroSlider;
