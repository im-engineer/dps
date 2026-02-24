import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export interface CardProps {
    image?: string;
    icon?: React.ReactNode;
    title: string;
    description: string;
    link?: string;
    linkText?: string;
    className?: string;
    delay?: number;
}

const Card: React.FC<CardProps> = ({
    image,
    icon,
    title,
    description,
    link,
    linkText = 'Read More',
    className = '',
    delay = 0
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -10 }}
            className={`glass group rounded-xl overflow-hidden flex flex-col h-full bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 border border-gray-100 ${className}`}
        >
            {/* Image Header */}
            {image && (
                <div className="relative h-48 overflow-hidden">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
            )}

            {/* Content */}
            <div className="p-6 md:p-8 flex flex-col flex-grow relative z-10 bg-white group-hover:bg-slate-50 transition-colors duration-300">
                {icon && (
                    <div className="w-14 h-14 rounded-full bg-primary-50 text-primary-800 flex items-center justify-center mb-6 group-hover:bg-primary-800 group-hover:text-white transition-colors duration-300">
                        {icon}
                    </div>
                )}

                <h3 className="text-xl font-bold font-serif text-primary-900 mb-3 leading-tight group-hover:text-primary-700 transition-colors">
                    {title}
                </h3>

                <p className="text-gray-600 font-light leading-relaxed mb-6 flex-grow">
                    {description}
                </p>

                {/* Actions */}
                {link && (
                    <div className="mt-auto pt-4 border-t border-gray-100 group-hover:border-primary-100 transition-colors">
                        <Link
                            to={link}
                            className="inline-flex items-center text-primary-800 font-medium hover:text-gold-600 transition-colors"
                        >
                            {linkText} <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                        </Link>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default Card;
