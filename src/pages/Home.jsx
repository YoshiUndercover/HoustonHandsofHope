import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroBg from '../assets/hero-bg.jpg';

const Home = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <div className="relative">
            {/* Hero Section */}
            <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Parallax Background Image */}
                <motion.div style={{ y }} className="absolute inset-0 z-0">
                    <img
                        src={heroBg}
                        alt="Helping Hands Background"
                        className="w-full h-full object-cover scale-110"
                    />
                    {/* Animated Gradient Overlay */}
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-primary/40 via-transparent to-accent/30"
                        animate={{
                            backgroundPosition: ['0% 0%', '100% 100%'],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            repeatType: 'reverse',
                        }}
                    />
                    <div className="absolute inset-0 bg-black/20"></div>
                </motion.div>

                {/* Floating Particles */}
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-accent/30 rounded-full"
                        style={{
                            left: `${20 + i * 15}%`,
                            top: `${30 + i * 10}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.3, 0.8, 0.3],
                        }}
                        transition={{
                            duration: 3 + i,
                            repeat: Infinity,
                            delay: i * 0.5,
                        }}
                    />
                ))}

                {/* Content Card */}
                <motion.div style={{ opacity }} className="relative z-10 container mx-auto px-4 flex justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
                        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                        transition={{ duration: 0.8, type: "spring" }}
                        whileHover={{ scale: 1.02 }}
                        className="bg-white/10 backdrop-blur-xl border border-white/30 rounded-3xl p-10 md:p-16 text-center max-w-3xl shadow-2xl relative overflow-hidden"
                    >
                        <div className="relative z-10">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                                className="text-4xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg"
                            >
                                <span className="inline-block">Houston Hands of</span>
                                <br />
                                <motion.span
                                    className="inline-block bg-gradient-to-r from-accent to-white bg-clip-text text-transparent"
                                    animate={{
                                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                                    }}
                                    transition={{
                                        duration: 5,
                                        repeat: Infinity,
                                    }}
                                >
                                    Hope
                                </motion.span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="text-lg md:text-xl text-white/90 mb-8 font-medium drop-shadow-md leading-relaxed"
                            >
                                Hands of Hope is a student led non-profit organization that intends to distribute food to Houston food banks by collecting donations and from the help of volunteers.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                            >
                                <motion.a
                                    href="#"
                                    className="inline-block bg-accent text-primary px-10 py-4 rounded-full text-lg font-bold shadow-lg relative overflow-hidden group"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span className="relative z-10">Support Us</span>
                                    <motion.div
                                        className="absolute inset-0 bg-white"
                                        initial={{ x: '-100%' }}
                                        whileHover={{ x: 0 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </motion.a>
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
                        <motion.div
                            className="w-1.5 h-1.5 bg-white rounded-full"
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>
                </motion.div>
            </div>

            {/* Bottom Call to Action Section */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="container mx-auto px-4 mt-32 mb-20"
            >
                <div className="max-w-4xl mx-auto bg-gradient-to-br from-accent/90 to-accent/70 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden shadow-2xl">
                    {/* Animated Background Pattern */}
                    <motion.div
                        className="absolute inset-0 opacity-10"
                        style={{
                            backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
                            backgroundSize: '30px 30px',
                        }}
                        animate={{
                            backgroundPosition: ['0px 0px', '30px 30px'],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />

                    <div className="relative z-10">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-4xl md:text-5xl font-display font-bold text-primary mb-4"
                        >
                            Hands United, Hunger Defeated
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="text-xl text-white mb-8"
                        >
                            Donate now to help someone in need!
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="mb-8"
                        >
                            <p className="text-white font-medium mb-2">Email:</p>
                            <a
                                href="mailto:houstonhandsofhope@gmail.com"
                                className="text-primary hover:text-white transition-colors text-lg font-semibold"
                            >
                                houstonhandsofhope@gmail.com
                            </a>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="text-2xl font-bold text-white mb-8"
                        >
                            Start making donations now!
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            <motion.a
                                href="/contact"
                                className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-glow transition-all"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                CONTACT US
                            </motion.a>
                            <motion.a
                                href="/about"
                                className="bg-white text-primary px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-glow transition-all"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                ABOUT US
                            </motion.a>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Home;
