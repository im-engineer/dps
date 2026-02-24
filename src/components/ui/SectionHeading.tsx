import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    centered?: boolean;
    light?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
    title,
    subtitle,
    centered = true,
    light = false
}) => {
    return (
        <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
            {subtitle && (
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className={`block text-sm font-bold tracking-wider uppercase mb-2 ${light ? 'text-gold-300' : 'text-gold-600'
                        }`}
                >
                    {subtitle}
                </motion.span>
            )}
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`text-3xl md:text-4xl lg:text-5xl font-serif font-bold ${light ? 'text-white' : 'text-primary-900'
                    }`}
            >
                {title}
            </motion.h2>
            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className={`h-1 w-20 mt-6 ${centered ? 'mx-auto' : ''
                    } ${light ? 'bg-gold-400' : 'bg-primary-800'}`}
            />
        </div>
    );
};

export default SectionHeading;
