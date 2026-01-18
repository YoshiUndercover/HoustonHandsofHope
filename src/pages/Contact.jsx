import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <div className="pt-32 pb-20 container mx-auto px-4 relative overflow-hidden">
            {/* Background Accent Elements */}
            <motion.div
                className="absolute top-20 right-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                }}
            />

            <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 100 }}
                className="bg-gradient-to-br from-accent/90 to-accent/70 rounded-t-3xl p-8 text-center mb-0 max-w-2xl mx-auto shadow-xl relative overflow-hidden"
            >
                <motion.div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: 'linear-gradient(45deg, white 25%, transparent 25%, transparent 75%, white 75%, white), linear-gradient(45deg, white 25%, transparent 25%, transparent 75%, white 75%, white)',
                        backgroundSize: '20px 20px',
                        backgroundPosition: '0 0, 10px 10px',
                    }}
                    animate={{
                        backgroundPosition: ['0px 0px, 10px 10px', '20px 20px, 30px 30px'],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
                <motion.h1
                    className="text-3xl font-bold text-primary relative z-10"
                    whileHover={{ scale: 1.05 }}
                >
                    Contact Us
                </motion.h1>
                <motion.h2
                    className="text-xl font-bold text-white relative z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    Houston Hands of Hope
                </motion.h2>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="bg-white max-w-2xl mx-auto p-8 md:p-12 rounded-b-3xl shadow-2xl relative"
            >
                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {['First Name', 'Last Name'].map((label, i) => (
                            <motion.div
                                key={label}
                                initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                                className="relative"
                            >
                                <label className="block text-xs font-bold text-primary mb-2">{label}</label>
                                <motion.input
                                    type="text"
                                    className="w-full border-b-2 border-primary/20 focus:border-accent outline-none py-3 text-primary transition-all"
                                    whileFocus={{ scale: 1.02, borderColor: "#85cee6" }}
                                />
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <label className="block text-xs font-bold text-primary mb-2">Email *</label>
                        <motion.input
                            type="email"
                            required
                            className="w-full border-b-2 border-primary/20 focus:border-accent outline-none py-3 text-primary transition-all"
                            whileFocus={{ scale: 1.02, borderColor: "#85cee6" }}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <label className="block text-xs font-bold text-primary mb-2">Subject</label>
                        <motion.input
                            type="text"
                            className="w-full border-b-2 border-primary/20 focus:border-accent outline-none py-3 text-primary transition-all"
                            whileFocus={{ scale: 1.02, borderColor: "#85cee6" }}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                    >
                        <label className="block text-xs font-bold text-primary mb-2">Message</label>
                        <motion.textarea
                            rows="4"
                            className="w-full border-b-2 border-primary/20 focus:border-accent outline-none py-3 text-primary transition-all resize-none"
                            whileFocus={{ scale: 1.02, borderColor: "#85cee6" }}
                        />
                    </motion.div>

                    <motion.div
                        className="pt-4 flex justify-end"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        <motion.button
                            type="submit"
                            className="bg-primary text-white px-12 py-3 rounded-full font-bold relative overflow-hidden group"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span className="relative z-10">Submit</span>
                            <motion.div
                                className="absolute inset-0 bg-accent"
                                initial={{ x: '-100%' }}
                                whileHover={{ x: 0 }}
                                transition={{ duration: 0.3 }}
                            />
                        </motion.button>
                    </motion.div>
                </form>
            </motion.div>

            <motion.div
                className="mt-20 text-center text-white relative z-10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <h3 className="text-2xl font-bold mb-8">Contact Details</h3>
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left bg-white/10 p-10 rounded-2xl backdrop-blur-md border border-white/20"
                    whileHover={{ boxShadow: "0 20px 40px rgba(133, 206, 230, 0.2)" }}
                >
                    <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                        <p className="font-bold mb-1 text-accent">Cy-Fair Helping Hands Address</p>
                        <p className="text-sm text-gray-300">9204 Emmott Rd, Houston, TX 77040</p>
                    </motion.div>
                    <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                        <p className="font-bold mb-1 text-accent">Cy-Fair Helping Hands Phone #</p>
                        <p className="text-sm text-gray-300">(281) 858-1222</p>
                    </motion.div>
                    <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                        <p className="font-bold mb-1 text-accent">Email</p>
                        <p className="text-sm text-gray-300">houstonhandsofhope@gmail.com</p>
                    </motion.div>
                    <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                        <p className="font-bold mb-1 text-accent">Social Media</p>
                        <a
                            href="https://www.instagram.com/houstonhandsofhope/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-gray-300 hover:text-accent transition-colors flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                            Instagram
                        </a>
                    </motion.div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Contact;
