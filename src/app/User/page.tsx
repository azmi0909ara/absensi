'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { IoArrowBack } from 'react-icons/io5';
import { db } from '@/../firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();

  const [loginData, setLoginData] = useState({ identifier: '', password: '' });
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNavigate = () => {
    router.push('/Regist');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setLoginData(prev => ({ ...prev, [id]: value }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const usersRef = collection(db, 'users');

      const qEmail = query(
        usersRef,
        where('email', '==', loginData.identifier),
        where('password', '==', loginData.password)
      );

      const qUsername = query(
        usersRef,
        where('username', '==', loginData.identifier),
        where('password', '==', loginData.password)
      );

      const [emailSnap, usernameSnap] = await Promise.all([
        getDocs(qEmail),
        getDocs(qUsername),
      ]);

      const userSnap = !emailSnap.empty ? emailSnap : !usernameSnap.empty ? usernameSnap : null;

      if (userSnap && !userSnap.empty) {

        const uid = userSnap.docs[0].id;
        localStorage.setItem('uid', uid);

        setIsSuccess(true);
        setTimeout(() => {
          router.push('/User/profile');
        }, 1500);

      } else {
        setError('Email/Username atau Password salah');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Terjadi kesalahan saat login');
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center bg-no-repeat text-gray-200"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(4,16,37,0.95) 0%, rgba(0, 32, 86, 0.88) 50%, rgba(14, 51, 100, 0.7) 100%), url('/bkg1.jpg')",
        backgroundBlendMode: 'overlay',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative backdrop-blur-xl bg-white/10 p-10 rounded-3xl shadow-2xl w-full max-w-md border border-blue-900/40"
      >

        {/* Back Button */}
        <button
          type="button"
          onClick={() => router.push('/choose')}
          className="absolute top-5 left-5 bg-blue-700 hover:bg-blue-800 text-white font-semibold p-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <IoArrowBack size={20} />
        </button>

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src="/imhere1.png" alt="IM HERE" className="h-28 w-auto drop-shadow-lg" />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-200">
          Log in to <span className="text-blue-300">Im Here !!</span>
        </h2>

        <form onSubmit={handleLogin}>

          {/* Identifier */}
          <div className="mb-4">
            <label htmlFor="identifier" className="block text-sm font-semibold text-blue-200 mb-2">
              Email address or username
            </label>
            <input
              type="text"
              id="identifier"
              value={loginData.identifier}
              onChange={handleChange}
              placeholder="Enter your email or username"
              className="w-full p-3 rounded-md bg-blue-950/30 text-white border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-semibold text-blue-200 mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={loginData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full p-3 rounded-md bg-blue-950/30 text-white border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-sm text-center mb-4">
              {error}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Log In
          </button>
        </form>

        {/* Sign Up Link */}
        <div className="mt-6 text-center text-sm text-gray-300">
          Don't have an account?{' '}
          <button
            type="button"
            onClick={handleNavigate}
            className="text-blue-300 hover:underline"
          >
            Sign up for ImHere
          </button>
        </div>
      </motion.div>

      {/* Success Notification */}
      {isSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute top-10 bg-green-200/20 backdrop-blur-lg border border-green-400 text-green-200 px-6 py-3 rounded-lg shadow-xl"
        >
          🎉 Login berhasil! Selamat datang di <span className="font-semibold">ImHere</span>!
        </motion.div>
      )}
    </div>
  );
}
