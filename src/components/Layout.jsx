import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png';

const Layout = ({ children }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About & Founders', path: '/about' },
        { name: 'Partners', path: '/partners' },
        { name: 'Contact Us', path: '/contact' },
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans text-white relative">
            {/* Animated Background Gradient */}
            <div className="fixed inset-0 bg-gradient-to-br from-primary via-primary-light to-primary-dark -z-10" />

            {/* Ambient Light Effects */}
            <div className="fixed top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '1s' }} />

            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? 'bg-primary/80 backdrop-blur-2xl shadow-2xl border-b border-white/10 py-3'
                    : 'bg-transparent py-6'
                    }`}
            >
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-4 group">
                        <motion.img
                            src={logo}
                            alt="Houston Hands of Hope"
                            className="h-14 w-auto"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        />
                        <span className="text-xl font-display font-bold tracking-tight hidden sm:block group-hover:text-accent transition-colors">
                            HOUSTON HANDS OF HOPE
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className="relative text-sm font-medium tracking-wide group"
                            >
                                <span className={`transition-colors ${location.pathname === link.path ? 'text-accent' : 'text-gray-200 hover:text-white'
                                    }`}>
                                    {link.name}
                                </span>
                                {location.pathname === link.path && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </Link>
                        ))}
                        <motion.a
                            href="#"
                            className="relative px-6 py-2.5 rounded-full text-sm font-bold overflow-hidden group"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span className="relative z-10 text-primary group-hover:text-white transition-colors">DONATE</span>
                            <div className="absolute inset-0 bg-accent group-hover:bg-white transition-colors" />
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-accent-light to-accent-dark opacity-0 group-hover:opacity-100 transition-opacity"
                                animate={{
                                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                }}
                                style={{ backgroundSize: '200% 200%' }}
                            />
                        </motion.a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <motion.button
                        className="md:hidden text-white p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        whileTap={{ scale: 0.9 }}
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </motion.button>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-primary/95 backdrop-blur-2xl pt-28 px-6 md:hidden"
                    >
                        <nav className="flex flex-col gap-8 items-center">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link
                                        to={link.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`text-2xl font-display font-bold ${location.pathname === link.path ? 'text-accent' : 'text-white'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.a
                                href="#"
                                className="mt-6 bg-accent text-primary px-10 py-4 rounded-full text-lg font-bold shadow-glow"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                DONATE
                            </motion.a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>

            <main className="flex-grow pt-0">
                {children}
            </main>

            <footer className="relative bg-primary-dark/50 backdrop-blur-xl py-12 border-t border-white/5 mt-20">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-gray-400 text-sm font-medium">
                        &copy; {new Date().getFullYear()} Houston Hands of Hope. All rights reserved.
                    </p>
                    <p className="text-gray-500 text-xs mt-2">
                        Making a difference in our community, one meal at a time.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
