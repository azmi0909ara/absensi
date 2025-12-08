'use client';

import Link from 'next/link';
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
  FaBars,
  FaTimes,
} from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : 'unset';
  }, [menuOpen]);

  return (
    <div className="bg-[#041025] text-white font-inter min-h-screen">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 py-4 bg-[#041025] fixed w-full z-30 top-0 border-b border-white/10 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex items-center space-x-2"
        >
          <span className="text-blue-500 font-extrabold text-lg select-none">
            ImHere!!!
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-semibold text-sm">
          {['Homepage', 'Feature', 'Contact'].map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.1,
                ease: 'easeOut',
              }}
            >
              <Link href={`/${item.toLowerCase()}`} className="hover:underline">
                {item}
              </Link>
            </motion.li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
          className="hidden md:flex items-center space-x-1 font-semibold text-sm cursor-pointer hover:underline"
        >
          <span>Need Help?</span>
          <FaEnvelope />
        </motion.div>

        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          exit={{ x: -300 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="md:hidden fixed top-16 left-0 w-full bg-[#06163a] z-20 p-6 space-y-4 text-sm font-semibold shadow-xl"
        >
          <Link href="/homepage" onClick={toggleMenu} className="block hover:underline">
            Home
          </Link>
          <Link href="/feature" onClick={toggleMenu} className="block hover:underline">
            Feature
          </Link>
          <Link href="/contact" onClick={toggleMenu} className="block hover:underline">
            Contact
          </Link>
        </motion.div>
      )}

      {/* HERO */}
      <header
        className="pt-40 pb-20 text-center px-4 relative overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(360deg, rgba(4,16,37,1) 0%, rgba(4,16,37,0.9) 40%, rgba(28, 11, 215, 0.3) 100%), url('/bkg1.jpg')",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-4xl md:text-5xl font-bold text-blue-400 mb-4"
        >
          Hubungi Kami
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-white/70 max-w-2xl mx-auto text-sm md:text-base"
        >
          Jika Anda memiliki pertanyaan, masukan, atau membutuhkan bantuan,
          silakan hubungi tim kami melalui kontak berikut.
        </motion.p>
      </header>

      {/* CONTACT GRID */}
      <section className="px-6 py-14 sm:px-12 md:px-20 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* EMAIL */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            className="bg-[#0a1f4f] p-6 rounded-lg border border-blue-600 shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-blue-400">
              <FaEnvelope /> Email
            </h3>
            <p className="text-white/80 text-sm">imhere.support@gmail.com</p>
          </motion.div>

          {/* PHONE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            className="bg-[#0a1f4f] p-6 rounded-lg border border-blue-600 shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-blue-400">
              <FaPhone /> Telepon / WhatsApp
            </h3>
            <p className="text-white/80 text-sm">+62 852-1855-3397</p>
          </motion.div>

          {/* ADDRESS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            className="bg-[#0a1f4f] p-6 rounded-lg border border-blue-600 shadow-lg transition col-span-1 md:col-span-2"
          >
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-blue-400">
              <FaMapMarkerAlt /> Alamat Pengembang
            </h3>
            <p className="text-white/80 text-sm leading-relaxed">
              Z-Code Development Team <br />
              Universitas XYZ, Jl. Kampus No. 123, Jakarta, Indonesia
            </p>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-6 text-center border-t border-white/10 bg-[#041025] text-sm text-white/60">
        © 2025 ImHere!!! — All rights reserved. | Created by Z-Code Dev Team
      </footer>
    </div>
  );
}
