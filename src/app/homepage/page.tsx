'use client';

import { useEffect, useState } from 'react';
import { FaMapMarkerAlt, FaArrowUp, FaBars, FaTimes } from 'react-icons/fa';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  const [showScroll, setShowScroll] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#041025] text-white font-inter overflow-hidden">

      {/* Navbar */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between px-6 py-4 bg-[#041025]/80 backdrop-blur-md fixed w-full z-30 top-0 shadow-md"
      >
        <motion.div whileHover={{ scale: 1.05 }} className="flex items-center space-x-2">
          <span className="text-blue-500 font-extrabold text-lg sm:text-xl select-none">ImHere!!!</span>
        </motion.div>

        {/* Desktop menu */}
        <ul className="hidden md:flex space-x-8 font-semibold text-sm">
          <motion.li whileHover={{ scale: 1.1 }}>
            <a className="hover:text-blue-400 transition-all" href="/homepage">Home</a>
          </motion.li>
          <motion.li whileHover={{ scale: 1.1 }}>
            <a className="hover:text-blue-400 transition-all" href="/feature">Features</a>
          </motion.li>
          <motion.li whileHover={{ scale: 1.1 }}>
            <a className="hover:text-blue-400 transition-all" href="/contact">Contact</a>
          </motion.li>
        </ul>

        {/* Present now */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="hidden md:flex items-center space-x-1 text-sm font-semibold cursor-pointer hover:text-blue-400 transition"
        >
          <span>Present Now</span>
          <FaMapMarkerAlt />
        </motion.div>

        {/* Mobile menu icon */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu">
            {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu dropdown */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: menuOpen ? "auto" : 0 }}
        transition={{ duration: 0.4 }}
        className="md:hidden overflow-hidden bg-[#041025] px-6 py-2 border-t border-blue-600 z-20 absolute top-16 w-full"
      >
        <ul className="flex flex-col space-y-4 text-sm font-medium py-2">
          <a href="/homepage" className="hover:text-blue-400 transition">Home</a>
          <a href="/feature" className="hover:text-blue-400 transition">Features</a>
          <a href="/contact" className="hover:text-blue-400 transition">Contact</a>
          <div className="flex items-center space-x-2 hover:text-blue-400 transition">
            <span>Present Now</span>
            <FaMapMarkerAlt />
          </div>
        </ul>
      </motion.div>

      {/* Hero Section */}
      <section
        className="pt-32 pb-50 px-4 sm:px-6 flex flex-col items-center text-center bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(4,16,37,1) 0%, rgba(4,16,37,0.92) 40%, rgba(28, 11, 215, 0.2) 100%), url('/bkg1.jpg')",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="flex justify-center mb-6"
        >
          <img src="/imhere1.png" alt="IM HERE" className="h-20 w-auto drop-shadow-xl" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#d3c7e9] leading-tight max-w-3xl"
        >
          E-Presence<br />
          <span className="text-blue-400">Im Heree</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.3 }}
          className="mt-4 max-w-lg text-sm sm:text-base text-[#d3c7e9] px-3"
        >
          Welcome to our site. This helps your organization improve presence accuracy & monitoring.
        </motion.p>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="flex flex-wrap justify-center items-center mt-6 text-xs sm:text-sm text-white/90 font-medium space-x-3 sm:space-x-6"
        >
          <li>Available for:</li>
          <li className="border-l border-white/40 pl-3">Student</li>
          <li className="border-l border-white/40 pl-3">Employee</li>
          <li className="border-l border-white/40 pl-3">Others</li>
        </motion.ul>

        <motion.div
          whileHover={{ scale: 1.08 }}
          className="mt-8"
        >
          <Link href="/choose">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition">
              Try It Now
            </button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1 }}
        className="bg-[#041025] py-10 px-4 sm:px-8 lg:px-20 text-sm md:text-base border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-center sm:text-left">
          <div>
            <h3 className="font-bold text-white mb-2">ImHere!!!</h3>
            <p className="text-white/60">A digital attendance app for students and employees.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Quick Links</h4>
            <ul className="space-y-1">
              <li><a href="/homepage" className="text-white/70 hover:text-white">Home</a></li>
              <li><a href="/feature" className="text-white/70 hover:text-white">Features</a></li>
              <li><a href="/contact" className="text-white/70 hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Contact</h4>
            <p className="text-white/60">present@imhere.com</p>
            <p className="text-white/60">+62 123-1234-1234</p>
          </div>
        </div>
        <div className="mt-6 text-center text-white/40 text-xs">
          © 2025 ImHere!!! All rights reserved.
        </div>
      </motion.footer>

      {/* Scroll to Top Button */}
      {showScroll && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.15 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xl hover:bg-blue-700 transition"
        >
          <FaArrowUp />
        </motion.button>
      )}
    </div>
  );
}
