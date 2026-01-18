import React from 'react';
import { motion } from 'framer-motion';
import partner1 from '../assets/partner1.png';
import partner2 from '../assets/partner2.png';

const Partners = () => {
  return (
    <div className="pt-32 pb-20 container mx-auto px-4 text-center relative">
      {/* Background Accent */}
      <motion.div
        className="absolute top-40 left-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
      />

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="text-5xl font-bold mb-6 text-white relative z-10"
      >
        Our <span className="bg-gradient-to-r from-accent to-white bg-clip-text text-transparent">Partners</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-2xl mx-auto text-lg text-gray-300 mb-16 relative z-10"
      >
        Houston Hands of Hope is thrilled to partner with organizations aligned with our mission.
        We distribute all donations among our partners and welcome both monetary and food contributions.
      </motion.p>

      <div className="flex flex-col items-center gap-12 max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 25px 50px rgba(133, 206, 230, 0.3)",
          }}
          className="bg-white p-10 rounded-2xl shadow-2xl cursor-pointer"
        >
          <motion.img
            src={partner1}
            alt="Partner Logo"
            className="h-32 w-auto object-contain"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          whileHover={{
            scale: 1.03,
            boxShadow: "0 30px 60px rgba(0, 0, 0, 0.3)",
          }}
          className="bg-white p-8 rounded-2xl shadow-2xl flex flex-col md:flex-row items-center gap-8 text-left group cursor-pointer"
        >
          <motion.img
            src={partner2}
            alt="Cy-Fair Helping Hands"
            className="h-24 w-auto object-contain"
            whileHover={{ scale: 1.15, rotate: -5 }}
            transition={{ duration: 0.3 }}
          />
          <div>
            <motion.h3
              className="text-xl font-bold text-primary mb-2"
              whileHover={{ color: "#85cee6" }}
            >
              Cy-Fair Helping Hands
            </motion.h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Cy-Fair Helping Hands is a non-profit organization dedicated to providing food for the hungry and homeless.
              Our goal is to support Cy-Fair Helping Hands by supplying the food donations and funds we raise to further their mission.
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-20 bg-gradient-to-r from-accent/90 to-accent/70 py-16 rounded-3xl relative overflow-hidden shadow-2xl"
      >
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
            backgroundSize: '40px 40px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '40px 40px'],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.h2
          className="text-4xl font-bold text-primary mb-4 relative z-10"
          whileHover={{ scale: 1.05 }}
        >
          Be the change for someone else!
        </motion.h2>
      </motion.div>
    </div>
  );
};

export default Partners;
