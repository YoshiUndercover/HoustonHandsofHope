import React from 'react';
import { motion } from 'framer-motion';
import founder1 from '../assets/founder1.jpg';
import founder2 from '../assets/founder2.webp';
import founder3 from '../assets/founder3.webp';

const About = () => {
    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.15,
                duration: 0.6,
                type: "spring",
                stiffness: 100,
            },
        }),
    };

    return (
        <div className="pt-32 pb-20 container mx-auto px-4 relative overflow-hidden">
            {/* Background Accent Elements */}
            <motion.div
                className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                }}
            />

            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 100 }}
                className="text-4xl md:text-5xl font-bold mb-12 text-center text-white relative"
            >
                About & <span className="bg-gradient-to-r from-accent to-white bg-clip-text text-transparent">Founders</span>
            </motion.h1>

            {/* Mission, About, Vision Container */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-accent/90 to-accent/70 rounded-[3rem] p-8 md:p-12 mb-20 max-w-6xl mx-auto shadow-2xl relative overflow-hidden"
            >
                {/* Animated Background Pattern */}
                <motion.div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative z-10">
                    {[
                        { title: "Mission", text: "Houston Hands of Hope is dedicated to fostering community growth by supplying nutritious food donations to local food banks, ensuring access to essentials, and offering a helping hand of hope to our community." },
                        { title: "About", text: "Houston Hands of Hope is a non-profit organization founded by three high school students from Bridgeland High School in Houston, Texas. We are dedicated to ending hunger in our community by providing local food banks with food donations." },
                        { title: "Vision", text: "Our vision is a community where no one goes hungry, where everyone has access to nutritious food, and where we are all empowered with unity to drive towards success." }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            custom={i}
                            variants={cardVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            whileHover={{
                                scale: 1.05,
                                rotateY: 5,
                                boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
                            }}
                            className="bg-white/20 rounded-2xl p-6 backdrop-blur-md border border-white/30 cursor-pointer transition-all"
                        >
                            <motion.h2
                                className="text-2xl font-bold mb-4 text-white"
                                whileHover={{ scale: 1.1 }}
                            >
                                {item.title}
                            </motion.h2>
                            <p className="text-white text-sm leading-relaxed">
                                {item.text}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Founders Section */}
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold mb-12 text-center text-white"
            >
                Founders
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
                {[
                    { name: "Shlok Vij", role: "Co-Founder", img: founder1 },
                    { name: "Aarav Goyal", role: "Co-Founder", img: founder2 },
                    { name: "Aadi Deosthale", role: "Co-Founder", img: founder3 }
                ].map((founder, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50, rotateY: -20 }}
                        whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: index * 0.2,
                            duration: 0.6,
                            type: "spring",
                        }}
                        whileHover={{
                            y: -10,
                            transition: { duration: 0.3 },
                        }}
                        className="flex flex-col items-center text-center group"
                    >
                        <motion.div
                            className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-accent mb-6 shadow-xl relative"
                            whileHover={{
                                scale: 1.1,
                                borderColor: "#ffffff",
                                boxShadow: "0 0 30px rgba(133, 206, 230, 0.6)",
                            }}
                            transition={{ duration: 0.3 }}
                        >
                            <img
                                src={founder.img}
                                alt={founder.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <motion.div
                                className="absolute inset-0 bg-accent/20"
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                            />
                        </motion.div>
                        <motion.h3
                            className="text-2xl font-bold text-white mb-1"
                            whileHover={{ scale: 1.05, color: "#85cee6" }}
                        >
                            {founder.name}
                        </motion.h3>
                        <p className="text-accent font-medium mb-2">{founder.role}</p>
                        <motion.p
                            className="text-gray-400 text-sm"
                            whileHover={{ color: "#ffffff" }}
                        >
                            houstonhandsofhope@gmail.com
                        </motion.p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default About;
