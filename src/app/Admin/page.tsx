'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { IoArrowBack } from 'react-icons/io5';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (email === 'admin123' && password === 'admin123') {
      router.push('/Admin/dashboard');
    } else {
      setErrorMsg('Invalid username or password');
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center bg-no-repeat text-gray-200"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(4,16,37,0.95) 0%, rgba(0, 32, 86, 0.85) 50%, rgba(14, 51, 100, 0.75) 100%), url('/bkg1.jpg')",
        backgroundBlendMode: 'overlay',
      }}
    >
      <div className="relative backdrop-blur-xl bg-white/10 p-10 rounded-3xl shadow-2xl w-full max-w-md border border-blue-900/40 animate-fadeIn">

        {/* Tombol Back */}
        <button
          type="button"
          onClick={() => router.push('/choose')}
          className="absolute top-5 left-5 bg-blue-700 hover:bg-blue-800 text-white font-semibold p-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        >
          <IoArrowBack size={20} />
        </button>

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src="/imhere1.png" alt="IM HERE" className="h-28 w-auto drop-shadow-lg" />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-200 tracking-wide">
          Log in Admin <span className="text-blue-300">IM Here !!</span>
        </h2>

        <form onSubmit={handleLogin}>

          {/* Username */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-blue-200 mb-2">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full p-3 rounded-md bg-blue-950/30 text-white border border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-blue-200 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full p-3 rounded-md bg-blue-950/30 text-white border border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Error */}
          {errorMsg && (
            <div className="mb-4 text-red-400 text-sm text-center">
              {errorMsg}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition"
          >
            Log In
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-300">
          Present By <a href="/" className="text-blue-300 hover:underline">Z-Code</a>
        </div>
      </div>

      {/* Animasi */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.6s ease-out;
          }
        `}
      </style>
    </div>
  );
}
