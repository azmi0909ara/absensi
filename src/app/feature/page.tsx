'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FaMapMarkerAlt,
  FaBars,
  FaTimes,
  FaClock,
  FaMapMarkedAlt,
  FaUserCheck,
  FaDatabase,
} from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function FeaturePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : 'unset';
  }, [menuOpen]);

  return (
    <div className="bg-[#041025] text-white font-inter min-h-screen overflow-hidden">

      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between px-6 py-4 bg-[#041025]/80 backdrop-blur-md fixed w-full z-30 top-0 border-b border-white/10 shadow-lg"
      >
        <motion.div whileHover={{ scale: 1.05 }} className="flex items-center space-x-2">
          <span className="text-blue-500 font-extrabold text-lg select-none">ImHere!!!</span>
        </motion.div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-8 font-semibold text-sm">
          {['Homepage', 'Feature', 'Contact'].map((item, i) => (
            <motion.li key={i} whileHover={{ scale: 1.1 }}>
              <Link
                href={`/${item.toLowerCase()}`}
                className="hover:text-blue-400 transition"
              >
                {item}
              </Link>
            </motion.li>
          ))}
        </ul>

        <motion.div
          whileHover={{ scale: 1.1 }}
          className="hidden md:flex items-center space-x-1 font-semibold text-sm cursor-pointer hover:text-blue-400"
        >
          <span>Present Now</span>
          <FaMapMarkerAlt />
        </motion.div>

        {/* Mobile Toggle */}
        <button onClick={toggleMenu} className="md:hidden">
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </motion.nav>

      {/* MOBILE MENU */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: menuOpen ? 'auto' : 0 }}
        transition={{ duration: 0.4 }}
        className="md:hidden overflow-hidden fixed top-16 left-0 w-full bg-[#06163a] z-20 p-6 space-y-4 text-sm font-semibold"
      >
        <Link href="/homepage" className="block hover:text-blue-400" onClick={toggleMenu}>
          Home
        </Link>
        <Link href="/feature" className="block hover:text-blue-400" onClick={toggleMenu}>
          Feature
        </Link>
        <Link href="/choose" className="block hover:text-blue-400" onClick={toggleMenu}>
          Login
        </Link>
      </motion.div>

      {/* HERO SECTION */}
      <header
        className="pt-40 pb-20 text-center px-4 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(360deg, rgba(4,16,37,1) 0%, rgba(4,16,37,0.9) 40%, rgba(28, 11, 215, 0.3) 100%), url('/bkg1.jpg')",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-bold text-blue-400 mb-4 drop-shadow-lg"
        >
          Fitur Unggulan
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.3 }}
          className="text-white/70 max-w-xl mx-auto text-sm md:text-base"
        >
          Jelajahi fitur aplikasi absensi digital ImHere!!! dengan desain modern,
          efisien, dan akurat.
        </motion.p>
      </header>

      {/* FITUR SECTION */}
      <section className="px-6 py-16 sm:px-12 md:px-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Fitur Card Component */}
          {[
            {
              icon: <FaClock className="text-blue-400 text-3xl" />,
              title: 'Absensi Real-time',
              desc: 'Pencatatan jam masuk secara langsung dan otomatis untuk memastikan akurasi kehadiran.',
            },
            {
              icon: <FaMapMarkedAlt className="text-blue-400 text-3xl" />,
              title: 'Validasi Lokasi',
              desc: 'Sistem memverifikasi posisi pengguna untuk mencegah kecurangan lokasi.',
            },
            {
              icon: <FaUserCheck className="text-blue-400 text-3xl" />,
              title: 'Riwayat Absensi',
              desc: 'Riwayat absensi dapat dilihat kapan saja oleh pengguna maupun admin.',
            },
            {
              icon: <FaDatabase className="text-blue-400 text-3xl" />,
              title: 'Database Aman',
              desc: 'Data disimpan aman di Firebase Firestore dengan update real-time.',
            },
          ].map((fitur, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-[#0a1f4f] p-6 rounded-xl border border-blue-600 shadow-lg hover:shadow-2xl transition"
            >
              <div className="flex items-center space-x-4 mb-4">
                {fitur.icon}
                <h3 className="text-xl font-semibold text-white">{fitur.title}</h3>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">{fitur.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="py-10 px-6 text-center border-t border-white/10 bg-[#041025] text-sm text-white/60"
      >
        © 2025 ImHere!!! — All rights reserved.
      </motion.footer>
    </div>
  );
}
